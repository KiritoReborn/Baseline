/**
 * Core Baseline integration and feature lookup
 */

import { features as webFeatures, groups } from 'web-features';
import type { BaselineStatus, WebFeature } from '../types.js';

export class BaselineEngine {
  private featuresCache: Map<string, WebFeature> = new Map();
  private bcdKeyCache: Map<string, string> = new Map();
  
  constructor() {
    this.initializeCache();
  }
  
  /**
   * Initialize the features cache for fast lookups
   */
  private initializeCache(): void {
    Object.entries(webFeatures).forEach(([id, featureData]) => {
      // Only process FeatureData (not moved/split features)
      if ('status' in featureData && featureData.status) {
        const feature = featureData as any; // Type assertion for now
        
        const webFeature: WebFeature = {
          id,
          name: feature.name || id,
          description: feature.description || '',
          group: feature.group || 'unknown',
          baseline: feature.status.baseline || false,
          baseline_low_date: feature.status.baseline_low_date,
          baseline_high_date: feature.status.baseline_high_date,
          compat_features: feature.compat_features || [],
          status: feature.status,
        };
        
        this.featuresCache.set(id, webFeature);
        
        // Index BCD keys for reverse lookup
        if (feature.compat_features) {
          feature.compat_features.forEach((bcdKey: string) => {
            this.bcdKeyCache.set(bcdKey, id);
          });
        }
      }
    });
  }
  
  /**
   * Get feature by ID
   */
  getFeatureById(featureId: string): WebFeature | undefined {
    return this.featuresCache.get(featureId);
  }

  /**
   * Get feature by ID (alias for compatibility)
   */
  async getFeature(featureId: string): Promise<WebFeature | null> {
    return this.getFeatureById(featureId) || null;
  }

  /**
   * Get all features (for listing)
   */
  async getAllFeatures(): Promise<WebFeature[]> {
    return Array.from(this.featuresCache.values());
  }
  
  /**
   * Get feature by BCD (Browser Compat Data) key
   */
  getFeatureByBcdKey(bcdKey: string): WebFeature | undefined {
    const featureId = this.bcdKeyCache.get(bcdKey);
    if (!featureId) return undefined;
    return this.featuresCache.get(featureId);
  }
  
  /**
   * Search features by name or description
   */
  searchFeatures(query: string, limit?: number): WebFeature[] {
    const normalizedQuery = query.toLowerCase();
    const results: WebFeature[] = [];
    
    this.featuresCache.forEach(feature => {
      if (
        feature.name.toLowerCase().includes(normalizedQuery) ||
        feature.description.toLowerCase().includes(normalizedQuery) ||
        feature.id.toLowerCase().includes(normalizedQuery)
      ) {
        results.push(feature);
      }
    });
    
    const sorted = results.sort((a, b) => a.name.localeCompare(b.name));
    return limit ? sorted.slice(0, limit) : sorted;
  }
  
  /**
   * Get features by group
   */
  getFeaturesByGroup(groupName: string): WebFeature[] {
    const results: WebFeature[] = [];
    
    this.featuresCache.forEach(feature => {
      if (feature.group === groupName) {
        results.push(feature);
      }
    });
    
    return results.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  /**
   * Get features by baseline status
   */
  getFeaturesByStatus(status: BaselineStatus): WebFeature[] {
    const results: WebFeature[] = [];
    
    this.featuresCache.forEach(feature => {
      if (feature.baseline === status) {
        results.push(feature);
      }
    });
    
    return results.sort((a, b) => a.name.localeCompare(b.name));
  }
  
  /**
   * Check if a feature meets baseline target
   */
  meetsBaselineTarget(feature: WebFeature, target: string): boolean {
    switch (target) {
      case 'widely-available':
        return feature.baseline === 'widely';
      
      case 'newly-available':
        return feature.baseline === 'newly' || feature.baseline === 'widely';
      
      case 'baseline-2025':
        return this.isFeatureFromYear(feature, 2025) || feature.baseline === 'widely';
      
      case 'baseline-2024':
        return this.isFeatureFromYear(feature, 2024) || 
               this.isFeatureFromYear(feature, 2025) || 
               feature.baseline === 'widely';
      
      case 'baseline-2023':
        return feature.baseline !== false && feature.baseline !== 'limited';
      
      default:
        return feature.baseline !== false;
    }
  }
  
  /**
   * Check if feature became available in specific year
   */
  private isFeatureFromYear(feature: WebFeature, year: number): boolean {
    if (!feature.baseline_low_date) return false;
    
    const featureYear = new Date(feature.baseline_low_date).getFullYear();
    return featureYear === year;
  }
  
  /**
   * Get severity level based on baseline status and target
   */
  getSeverityLevel(
    feature: WebFeature, 
    target: string, 
    rules: Record<string, string>
  ): 'error' | 'warning' | 'info' | 'off' {
    const groupRule = rules[feature.group] || 'warning';
    
    if (groupRule === 'off') return 'off';
    if (this.meetsBaselineTarget(feature, target)) return 'info';
    
    // Non-compliant features get the configured severity
    return groupRule as 'error' | 'warning' | 'info';
  }
  
  /**
   * Get suggestions for non-baseline features
   */
  getSuggestions(feature: WebFeature): string[] {
    const suggestions: string[] = [];
    
    if (feature.baseline === false) {
      suggestions.push(`Feature "${feature.name}" has limited browser support`);
      suggestions.push('Consider using a polyfill or alternative approach');
      
      // Add specific suggestions based on feature group
      switch (feature.group) {
        case 'css':
          suggestions.push('Check if there\'s a CSS fallback available');
          suggestions.push('Consider using @supports for feature detection');
          break;
        
        case 'javascript':
          suggestions.push('Look for a polyfill on polyfill.io');
          suggestions.push('Consider using a transpiler like Babel');
          break;
        
        case 'html':
          suggestions.push('Provide fallback content for unsupported browsers');
          break;
      }
    } else if (feature.baseline === 'newly') {
      suggestions.push(`Feature "${feature.name}" is newly available (${feature.baseline_low_date})`);
      suggestions.push('Consider providing fallbacks for older browsers');
    }
    
    return suggestions;
  }
  
  /**
   * Get all available groups
   */
  getAvailableGroups(): Array<{ id: string; name: string; featureCount: number }> {
    const groupCounts = new Map<string, number>();
    
    this.featuresCache.forEach(feature => {
      const count = groupCounts.get(feature.group) || 0;
      groupCounts.set(feature.group, count + 1);
    });
    
    return Object.entries(groups).map(([id, group]) => ({
      id,
      name: group.name,
      featureCount: groupCounts.get(id) || 0,
    }));
  }
  
  /**
   * Get statistics about the current feature set
   */
  getStatistics() {
    const stats = {
      totalFeatures: this.featuresCache.size,
      byStatus: {
        widely: 0,
        newly: 0,
        limited: 0,
      },
      byGroup: new Map<string, number>(),
      recentlyAdded: [] as WebFeature[],
    };
    
    this.featuresCache.forEach(feature => {
      // Count by status
      if (feature.baseline === 'widely') stats.byStatus.widely++;
      else if (feature.baseline === 'newly') stats.byStatus.newly++;
      else stats.byStatus.limited++;
      
      // Count by group
      const groupCount = stats.byGroup.get(feature.group) || 0;
      stats.byGroup.set(feature.group, groupCount + 1);
      
      // Find recently added features (within last 6 months)
      if (feature.baseline_low_date) {
        const sixMonthsAgo = new Date();
        sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
        
        if (new Date(feature.baseline_low_date) > sixMonthsAgo) {
          stats.recentlyAdded.push(feature);
        }
      }
    });
    
    // Sort recently added by date
    stats.recentlyAdded.sort((a, b) => {
      if (!a.baseline_low_date || !b.baseline_low_date) return 0;
      return new Date(b.baseline_low_date).getTime() - new Date(a.baseline_low_date).getTime();
    });
    
    return stats;
  }
  
  /**
   * Check for updates to web-features data
   */
  async checkForUpdates(): Promise<{ hasUpdates: boolean; currentVersion: string; latestVersion?: string }> {
    try {
      // This would typically check npm registry for updates
      // For now, we'll just return the current version
      const packageJson = await import('../../package.json', { assert: { type: 'json' } });
      return {
        hasUpdates: false,
        currentVersion: packageJson.default.dependencies['web-features'],
      };
    } catch (error) {
      return {
        hasUpdates: false,
        currentVersion: 'unknown',
      };
    }
  }
}

// Export singleton instance
export const baselineEngine = new BaselineEngine();
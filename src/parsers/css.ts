/**
 * CSS Parser - Extracts CSS features and checks Baseline compatibility
 */

import { parse } from 'css-tree';
import { baselineEngine } from '../core/baseline.js';
import type { FeatureUsage, Parser, BaselineConfig } from '../types.js';

export class CSSParser implements Parser {
  name = 'css';
  extensions = ['.css', '.scss', '.sass', '.less'];

  async parse(content: string, filePath: string, config?: BaselineConfig): Promise<FeatureUsage[]> {
    const features: FeatureUsage[] = [];
    
    try {
      const ast = parse(content, {
        filename: filePath,
        positions: true,
        onParseError: (error) => {
          console.warn(`CSS Parse warning in ${filePath}:`, error.message);
        }
      });

      // Walk through the AST and extract features
      this.walkAST(ast, features, content, config);
      
    } catch (error) {
      console.error(`Failed to parse CSS file ${filePath}:`, error);
    }

    return features;
  }

  private walkAST(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    if (!node) return;

    switch (node.type) {
      case 'Property':
        this.extractPropertyFeatures(node, features, content, config);
        break;
      
      case 'PseudoClassSelector':
      case 'PseudoElementSelector':
        this.extractPseudoFeatures(node, features, content, config);
        break;
      
      case 'AtRule':
        this.extractAtRuleFeatures(node, features, content, config);
        break;
      
      case 'Function':
        this.extractFunctionFeatures(node, features, content, config);
        break;
    }

    // Recursively walk child nodes
    if (node.children) {
      node.children.forEach((child: any) => {
        this.walkAST(child, features, content, config);
      });
    }

    // Handle other node types that might have children
    ['prelude', 'block', 'left', 'right', 'value'].forEach(prop => {
      if (node[prop]) {
        this.walkAST(node[prop], features, content, config);
      }
    });
  }

  private extractPropertyFeatures(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    const propertyName = node.name;
    const position = this.getPosition(node, content);
    
    // Check for property itself
    const propertyBcdKey = `css.properties.${propertyName}`;
    this.checkFeature(propertyBcdKey, propertyName, position, features, config);
    
    // Check property values if available
    if (node.value && node.value.children) {
      node.value.children.forEach((valueNode: any) => {
        if (valueNode.type === 'Identifier') {
          const valueBcdKey = `css.properties.${propertyName}.${valueNode.name}`;
          this.checkFeature(valueBcdKey, `${propertyName}: ${valueNode.name}`, position, features, config);
        }
      });
    }
  }

  private extractPseudoFeatures(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    const pseudoName = node.name;
    const position = this.getPosition(node, content);
    
    const bcdKey = node.type === 'PseudoClassSelector' 
      ? `css.selectors.${pseudoName}`
      : `css.selectors.${pseudoName}`;
    
    this.checkFeature(bcdKey, `:${pseudoName}`, position, features, config);
  }

  private extractAtRuleFeatures(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    const ruleName = node.name;
    const position = this.getPosition(node, content);
    
    const bcdKey = `css.at-rules.${ruleName}`;
    this.checkFeature(bcdKey, `@${ruleName}`, position, features, config);
  }

  private extractFunctionFeatures(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    const functionName = node.name;
    const position = this.getPosition(node, content);
    
    // CSS functions are often under types
    const bcdKey = `css.types.${functionName}`;
    this.checkFeature(bcdKey, `${functionName}()`, position, features, config);
  }

  private checkFeature(
    bcdKey: string, 
    displayName: string, 
    position: { line: number; column: number }, 
    features: FeatureUsage[], 
    config?: BaselineConfig
  ): void {
    const feature = baselineEngine.getFeatureByBcdKey(bcdKey);
    
    if (feature) {
      const target = config?.target || 'baseline-2024';
      const rules = config?.rules || { css: 'warning' };
      
      const severity = baselineEngine.getSeverityLevel(feature, target, rules);
      
      if (severity !== 'off') {
        const featureUsage: FeatureUsage = {
          feature: feature.id,
          line: position.line,
          column: position.column,
          baselineStatus: feature.baseline,
          firstAvailable: feature.baseline_low_date,
          widelyAvailable: feature.baseline_high_date,
          name: feature.name,
          description: feature.description,
          group: feature.group,
          context: displayName,
          severity: severity as 'error' | 'warning' | 'info',
          suggestions: baselineEngine.getSuggestions(feature),
        };
        
        features.push(featureUsage);
      }
    }
  }

  private getPosition(node: any, content: string): { line: number; column: number } {
    if (node.loc && node.loc.start) {
      return {
        line: node.loc.start.line,
        column: node.loc.start.column
      };
    }
    
    // Fallback: try to find position in content
    return { line: 1, column: 1 };
  }
}

// Advanced CSS feature detection patterns
export const CSS_FEATURE_PATTERNS = {
  // Container queries
  containerQueries: /@container\s*[^{]*\{/g,
  
  // Cascade layers
  cascadeLayers: /@layer\s+/g,
  
  // CSS nesting (native)
  nativeNesting: /&\s*[{:]/g,
  
  // CSS custom properties (variables)
  customProperties: /var\s*\(\s*--[^)]+\)/g,
  
  // Logical properties
  logicalProperties: /(margin|padding|border)-(inline|block)-(start|end)/g,
  
  // Modern color functions
  modernColors: /(oklch|oklab|lch|lab)\s*\(/g,
  
  // Subgrid
  subgrid: /grid-template-(rows|columns)\s*:\s*subgrid/g,
  
  // CSS math functions
  mathFunctions: /(min|max|clamp|calc)\s*\(/g,
  
  // Viewport units
  viewportUnits: /\d+(vh|vw|vmin|vmax|dvh|dvw|lvh|lvw|svh|svw)/g,
  
  // CSS Grid features
  gridFeatures: /(display\s*:\s*grid|grid-template|grid-area|grid-gap|gap)/g,
  
  // Flexbox features
  flexboxFeatures: /(display\s*:\s*flex|flex-direction|justify-content|align-items)/g,
  
  // CSS Transforms
  transforms: /transform\s*:\s*[^;]+/g,
  
  // CSS Transitions
  transitions: /transition(-property|-duration|-timing-function|-delay)?\s*:/g,
  
  // CSS Animations
  animations: /(animation(-name|-duration|-timing-function|-delay|-iteration-count|-direction|-fill-mode|-play-state)?|@keyframes)\s*[:{]/g,
  
  // CSS Filters
  filters: /filter\s*:\s*[^;]+/g,
  
  // CSS Backdrop Filter
  backdropFilter: /backdrop-filter\s*:\s*[^;]+/g,
  
  // CSS Clip Path
  clipPath: /clip-path\s*:\s*[^;]+/g,
  
  // CSS Mask
  mask: /mask(-image|-position|-size|-repeat|-origin|-clip)?\s*:/g,
  
  // CSS Shapes
  shapes: /shape-(outside|inside|margin)\s*:/g,
  
  // CSS Writing Modes
  writingModes: /writing-mode\s*:\s*(vertical-rl|vertical-lr|horizontal-tb)/g,
  
  // CSS Scroll Snap
  scrollSnap: /scroll-snap-(type|align|stop)\s*:/g,
  
  // CSS Position Sticky
  stickyPosition: /position\s*:\s*sticky/g,
  
  // CSS Focus Visible
  focusVisible: /:focus-visible/g,
  
  // CSS Has Selector
  hasSelector: /:has\s*\(/g,
  
  // CSS Where Selector
  whereSelector: /:where\s*\(/g,
  
  // CSS Is Selector
  isSelector: /:is\s*\(/g,
};
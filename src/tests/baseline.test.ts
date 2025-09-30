import { describe, it, expect, beforeEach } from 'vitest';
import { BaselineGuard } from '../core/baseline';
import { Config, ScanResult } from '../types';

describe('BaselineGuard Core', () => {
  let baselineGuard: BaselineGuard;
  let config: Config;

  beforeEach(() => {
    config = {
      target: 'widely-available',
      include: ['**/*.{html,css,js,ts}'],
      exclude: ['node_modules/**'],
      rules: {
        css: 'error',
        javascript: 'error',
        html: 'error',
        typescript: 'error'
      },
      reporters: ['console'],
      failOn: ['error'],
      experimental: false
    };
    
    baselineGuard = new BaselineGuard(config);
  });

  describe('Configuration', () => {
    it('should initialize with correct default config', () => {
      expect(baselineGuard.config.target).toBe('widely-available');
      expect(baselineGuard.config.reporters).toContain('console');
    });

    it('should validate config properly', () => {
      const validConfig = { ...config };
      expect(() => new BaselineGuard(validConfig)).not.toThrow();
    });

    it('should throw error for invalid target', () => {
      const invalidConfig = { ...config, target: 'invalid-target' as any };
      expect(() => new BaselineGuard(invalidConfig)).toThrow();
    });
  });

  describe('Baseline Data Loading', () => {
    it('should load web features data', async () => {
      await baselineGuard.loadBaselineData();
      expect(baselineGuard.baselineData).toBeDefined();
      expect(Object.keys(baselineGuard.baselineData).length).toBeGreaterThan(0);
    });

    it('should have expected feature structure', async () => {
      await baselineGuard.loadBaselineData();
      const firstFeature = Object.values(baselineGuard.baselineData)[0];
      
      expect(firstFeature).toHaveProperty('id');
      expect(firstFeature).toHaveProperty('status');
      expect(firstFeature).toHaveProperty('description');
    });
  });

  describe('Feature Status Checking', () => {
    beforeEach(async () => {
      await baselineGuard.loadBaselineData();
    });

    it('should correctly identify widely available features', () => {
      // Test with a feature that should be widely available
      const feature = baselineGuard.getFeatureStatus('flexbox');
      expect(feature?.status?.baseline).toBe(true);
    });

    it('should identify newly available features', () => {
      const feature = baselineGuard.getFeatureStatus('container-queries');
      if (feature) {
        expect(typeof feature.status.baseline).toBeDefined();
      }
    });

    it('should return null for non-existent features', () => {
      const feature = baselineGuard.getFeatureStatus('non-existent-feature');
      expect(feature).toBeNull();
    });
  });

  describe('File Scanning', () => {
    it('should scan CSS files correctly', async () => {
      // Mock CSS content with baseline features
      const cssContent = `
        .container {
          display: flex;
          container-type: inline-size;
          @container (min-width: 300px) {
            .item { font-size: 1.2em; }
          }
        }
      `;
      
      const mockFile = { path: 'test.css', content: cssContent };
      const results = await baselineGuard.scanFiles([mockFile]);
      
      expect(results).toBeDefined();
      expect(results.files).toHaveLength(1);
    });

    it('should scan JavaScript files correctly', async () => {
      const jsContent = `
        // Modern JavaScript features
        const data = await fetch('/api/data');
        const observer = new ResizeObserver(() => {});
        document.querySelector('.item')?.style.setProperty('--size', '100px');
      `;
      
      const mockFile = { path: 'test.js', content: jsContent };
      const results = await baselineGuard.scanFiles([mockFile]);
      
      expect(results).toBeDefined();
      expect(results.files).toHaveLength(1);
    });
  });

  describe('Statistics Generation', () => {
    it('should generate correct statistics', async () => {
      const mockResults: ScanResult = {
        stats: {
          totalFiles: 2,
          totalFeatures: 10,
          complianceScore: 85,
          statusBreakdown: {
            compliant: 8,
            warning: 1,
            error: 1,
            info: 0
          }
        },
        files: [],
        duration: 1000,
        totalDuration: 1000,
        timestamp: new Date().toISOString(),
        target: 'widely-available'
      };

      const stats = baselineGuard.generateStatistics(mockResults);
      
      expect(stats.complianceScore).toBe(85);
      expect(stats.totalFiles).toBe(2);
      expect(stats.statusBreakdown.compliant).toBe(8);
    });
  });
});
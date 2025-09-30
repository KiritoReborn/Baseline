import { describe, it, expect } from 'vitest';
import { BaselineEngine } from '../core/baseline.js';

describe('BaselineEngine Integration', () => {
  it('should initialize and load features', async () => {
    const engine = new BaselineEngine();
    expect(engine).toBeDefined();
    
    // Test that we can get some basic features
    const feature = await engine.getFeature('flexbox');
    expect(feature).toBeTruthy();
    
    if (feature) {
      expect(feature.id).toBe('flexbox');
      expect(feature).toHaveProperty('name');
      expect(feature).toHaveProperty('description');
    }
  });

  it('should find features by BCD key', async () => {
    const engine = new BaselineEngine();
    const feature = await engine.getFeatureByBcdKey('css.properties.display');
    
    if (feature) {
      expect(feature).toHaveProperty('id');
      expect(feature).toHaveProperty('compat_features');
    }
  });

  it('should get available groups', async () => {
    const engine = new BaselineEngine();
    const groups = await engine.getAvailableGroups();
    
    expect(Array.isArray(groups)).toBe(true);
    expect(groups.length).toBeGreaterThan(0);
  });
});
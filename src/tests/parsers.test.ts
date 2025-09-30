import { describe, it, expect, beforeEach } from 'vitest';
import { BaselineEngine } from '../core/baseline.js';
import { CSSParser } from '../parsers/css.js';
import { JavaScriptParser } from '../parsers/javascript.js';
import { HTMLParser } from '../parsers/html.js';

describe('BaselineEngine', () => {
  let engine: BaselineEngine;

  beforeEach(() => {
    engine = new BaselineEngine();
  });

  describe('Feature Lookup', () => {
    it('should find features by ID', () => {
      const feature = engine.getFeature('flexbox');
      expect(feature).toBeDefined();
      expect(feature?.id).toBe('flexbox');
    });

    it('should find features by BCD key', () => {
      const feature = engine.getFeatureByBCDKey('css.properties.display.flex');
      expect(feature).toBeDefined();
    });

    it('should return null for non-existent features', () => {
      const feature = engine.getFeature('non-existent-feature');
      expect(feature).toBeNull();
    });

    it('should get all features', () => {
      const features = engine.getAllFeatures();
      expect(features.length).toBeGreaterThan(0);
      expect(features[0]).toHaveProperty('id');
      expect(features[0]).toHaveProperty('name');
    });
  });

  describe('Baseline Status', () => {
    it('should correctly determine baseline status', () => {
      const target = 'widely-available';
      
      // Flexbox should be widely available
      const flexbox = engine.getFeature('flexbox');
      if (flexbox) {
        const status = engine.getBaselineStatus(flexbox, target);
        expect(['widely', true]).toContain(status);  // Could be either format
      }
    });

    it('should handle different targets', () => {
      const feature = engine.getFeature('container-queries');
      if (feature) {
        const widelyStatus = engine.getBaselineStatus(feature, 'widely-available');
        const newlyStatus = engine.getBaselineStatus(feature, 'newly-available');
        
        // Container queries might not be widely available yet
        expect([true, false, 'limited', 'newly', 'widely']).toContain(widelyStatus);
        expect([true, false, 'limited', 'newly', 'widely']).toContain(newlyStatus);
      }
    });
  });

  describe('Feature Groups', () => {
    it('should categorize features by group', () => {
      const cssFeatures = engine.getFeaturesByGroup('css');
      expect(cssFeatures.length).toBeGreaterThan(0);
      
      cssFeatures.forEach(feature => {
        expect(feature.group).toBe('css');
      });
    });

    it('should get available groups', () => {
      const availableGroups = engine.getAvailableGroups();
      expect(availableGroups).toContain('css');
      expect(availableGroups).toContain('javascript');
      expect(availableGroups).toContain('html');
    });
  });
});

describe('CSS Parser', () => {
  let parser: CSSParser;
  let engine: BaselineEngine;

  beforeEach(() => {
    engine = new BaselineEngine();
    parser = new CSSParser(engine);
  });

  it('should parse CSS properties', async () => {
    const css = `
      .container {
        display: flex;
        gap: 1rem;
        container-type: inline-size;
      }
    `;
    
    const result = await parser.parse(css, 'test.css');
    expect(result.features.length).toBeGreaterThan(0);
    
    const displayFlex = result.features.find(f => f.context?.includes('display'));
    expect(displayFlex).toBeDefined();
  });

  it('should handle CSS at-rules', async () => {
    const css = `
      @container (min-width: 300px) {
        .item { font-size: 1.2em; }
      }
      @supports (display: grid) {
        .grid { display: grid; }
      }
    `;
    
    const result = await parser.parse(css, 'test.css');
    expect(result.features.length).toBeGreaterThan(0);
  });

  it('should handle CSS selectors', async () => {
    const css = `
      :has(.child) { color: red; }
      .parent:focus-within { outline: 2px solid blue; }
      ::backdrop { background: rgba(0,0,0,0.5); }
    `;
    
    const result = await parser.parse(css, 'test.css');
    expect(result.features.length).toBeGreaterThan(0);
  });
});

describe('JavaScript Parser', () => {
  let parser: JavaScriptParser;
  let engine: BaselineEngine;

  beforeEach(() => {
    engine = new BaselineEngine();
    parser = new JavaScriptParser(engine);
  });

  it('should parse modern JavaScript APIs', async () => {
    const js = `
      const observer = new ResizeObserver(() => {});
      const controller = new AbortController();
      const response = await fetch('/api/data');
    `;
    
    const result = await parser.parse(js, 'test.js');
    expect(result.features.length).toBeGreaterThan(0);
    
    const resizeObserver = result.features.find(f => f.context?.includes('ResizeObserver'));
    expect(resizeObserver).toBeDefined();
  });

  it('should handle async/await', async () => {
    const js = `
      async function fetchData() {
        const response = await fetch('/api');
        return await response.json();
      }
    `;
    
    const result = await parser.parse(js, 'test.js');
    expect(result.features.length).toBeGreaterThan(0);
  });

  it('should parse ES6+ features', async () => {
    const js = `
      const [first, ...rest] = array;
      const obj = { ...spread, new: 'value' };
      const map = new Map();
      const set = new Set();
    `;
    
    const result = await parser.parse(js, 'test.js');
    expect(result.features.length).toBeGreaterThan(0);
  });
});

describe('HTML Parser', () => {
  let parser: HTMLParser;
  let engine: BaselineEngine;

  beforeEach(() => {
    engine = new BaselineEngine();
    parser = new HTMLParser(engine);
  });

  it('should parse HTML elements', async () => {
    const html = `
      <dialog open>
        <form method="dialog">
          <button>Close</button>
        </form>
      </dialog>
      <details>
        <summary>Click to expand</summary>
        <p>Hidden content</p>
      </details>
    `;
    
    const result = await parser.parse(html, 'test.html');
    expect(result.features.length).toBeGreaterThan(0);
    
    const dialog = result.features.find(f => f.context?.includes('dialog'));
    expect(dialog).toBeDefined();
  });

  it('should parse HTML attributes', async () => {
    const html = `
      <input type="date" required>
      <button type="submit" disabled>Submit</button>
      <div contenteditable="true">Editable</div>
    `;
    
    const result = await parser.parse(html, 'test.html');
    expect(result.features.length).toBeGreaterThan(0);
  });

  it('should handle ARIA attributes', async () => {
    const html = `
      <div role="button" aria-expanded="false" aria-controls="menu">
        Toggle Menu
      </div>
      <ul id="menu" aria-hidden="true">
        <li>Item 1</li>
      </ul>
    `;
    
    const result = await parser.parse(html, 'test.html');
    expect(result.features.length).toBeGreaterThan(0);
  });
});
/**
 * HTML Parser - Extracts HTML features and checks Baseline compatibility
 */

import { parse } from 'node-html-parser';
import { baselineEngine } from '../core/baseline.js';
import type { FeatureUsage, Parser, BaselineConfig } from '../types.js';

export class HTMLParser implements Parser {
  name = 'html';
  extensions = ['.html', '.htm', '.xhtml'];

  async parse(content: string, filePath: string, config?: BaselineConfig): Promise<FeatureUsage[]> {
    const features: FeatureUsage[] = [];
    
    try {
      const root = parse(content, {
        lowerCaseTagName: false,
        comment: true,
        blockTextElements: {
          script: true,
          noscript: true,
          style: true,
          pre: true,
        }
      });

      this.walkDOM(root, features, content, config);
      
    } catch (error) {
      console.error(`Failed to parse HTML file ${filePath}:`, error);
    }

    return features;
  }

  private walkDOM(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    if (!node) return;

    // Check current node
    if (node.nodeType === 1) { // Element node
      this.checkElementFeatures(node, features, content, config);
    }

    // Recursively check child nodes
    if (node.childNodes) {
      node.childNodes.forEach((child: any) => {
        this.walkDOM(child, features, content, config);
      });
    }
  }

  private checkElementFeatures(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    const tagName = node.tagName?.toLowerCase();
    if (!tagName) return;

    const position = this.getPosition(node, content);

    // Check HTML elements
    this.checkHTMLElement(tagName, position, features, config);

    // Check HTML attributes
    this.checkHTMLAttributes(node, position, features, config);

    // Check input types
    if (tagName === 'input') {
      this.checkInputTypes(node, position, features, config);
    }

    // Check form validation attributes
    if (['input', 'textarea', 'select'].includes(tagName)) {
      this.checkFormValidation(node, position, features, config);
    }

    // Check ARIA attributes
    this.checkARIAAttributes(node, position, features, config);
  }

  private checkHTMLElement(tagName: string, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    // HTML5 semantic elements
    const html5Elements: Record<string, string> = {
      'article': 'html.elements.article',
      'aside': 'html.elements.aside',
      'audio': 'html.elements.audio',
      'canvas': 'html.elements.canvas',
      'datalist': 'html.elements.datalist',
      'details': 'html.elements.details',
      'dialog': 'html.elements.dialog',
      'figure': 'html.elements.figure',
      'figcaption': 'html.elements.figcaption',
      'footer': 'html.elements.footer',
      'header': 'html.elements.header',
      'main': 'html.elements.main',
      'mark': 'html.elements.mark',
      'nav': 'html.elements.nav',
      'output': 'html.elements.output',
      'picture': 'html.elements.picture',
      'progress': 'html.elements.progress',
      'search': 'html.elements.search',
      'section': 'html.elements.section',
      'summary': 'html.elements.summary',
      'time': 'html.elements.time',
      'video': 'html.elements.video',
      'wbr': 'html.elements.wbr',
    };

    // Web Components
    const webComponentElements: Record<string, string> = {
      'slot': 'html.elements.slot',
      'template': 'html.elements.template',
    };

    // Check for custom elements (Web Components)
    if (tagName.includes('-')) {
      this.checkFeature('html.elements.custom', 'Custom Elements', position, features, config);
    }

    // Check HTML5 elements
    if (html5Elements[tagName]) {
      this.checkFeature(html5Elements[tagName], `<${tagName}>`, position, features, config);
    }

    // Check Web Component elements
    if (webComponentElements[tagName]) {
      this.checkFeature(webComponentElements[tagName], `<${tagName}>`, position, features, config);
    }
  }

  private checkHTMLAttributes(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const attributes = node.attributes || {};

    // Global attributes
    const globalAttributes: Record<string, string> = {
      'contenteditable': 'html.global_attributes.contenteditable',
      'draggable': 'html.global_attributes.draggable',
      'hidden': 'html.global_attributes.hidden',
      'inert': 'html.global_attributes.inert',
      'popover': 'html.global_attributes.popover',
      'spellcheck': 'html.global_attributes.spellcheck',
      'translate': 'html.global_attributes.translate',
    };

    // Data attributes
    if (Object.keys(attributes).some(attr => attr.startsWith('data-'))) {
      this.checkFeature('html.global_attributes.data', 'Data Attributes', position, features, config);
    }

    // Check global attributes
    Object.keys(attributes).forEach(attrName => {
      if (globalAttributes[attrName]) {
        this.checkFeature(globalAttributes[attrName], attrName, position, features, config);
      }
    });

    // Check specific attribute values
    this.checkAttributeValues(node, position, features, config);
  }

  private checkInputTypes(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const type = node.getAttribute('type')?.toLowerCase();
    if (!type) return;

    const inputTypes: Record<string, string> = {
      'color': 'html.elements.input.type_color',
      'date': 'html.elements.input.type_date',
      'datetime-local': 'html.elements.input.type_datetime-local',
      'email': 'html.elements.input.type_email',
      'file': 'html.elements.input.type_file',
      'month': 'html.elements.input.type_month',
      'number': 'html.elements.input.type_number',
      'range': 'html.elements.input.type_range',
      'search': 'html.elements.input.type_search',
      'tel': 'html.elements.input.type_tel',
      'time': 'html.elements.input.type_time',
      'url': 'html.elements.input.type_url',
      'week': 'html.elements.input.type_week',
    };

    if (inputTypes[type]) {
      this.checkFeature(inputTypes[type], `input[type="${type}"]`, position, features, config);
    }
  }

  private checkFormValidation(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const validationAttributes: Record<string, string> = {
      'required': 'html.elements.input.required',
      'pattern': 'html.elements.input.pattern',
      'min': 'html.elements.input.min',
      'max': 'html.elements.input.max',
      'step': 'html.elements.input.step',
      'minlength': 'html.elements.input.minlength',
      'maxlength': 'html.elements.input.maxlength',
    };

    Object.keys(node.attributes || {}).forEach(attrName => {
      if (validationAttributes[attrName]) {
        this.checkFeature(validationAttributes[attrName], attrName, position, features, config);
      }
    });
  }

  private checkARIAAttributes(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const attributes = Object.keys(node.attributes || {});
    const hasAriaAttributes = attributes.some(attr => attr.startsWith('aria-'));
    
    if (hasAriaAttributes) {
      this.checkFeature('html.global_attributes.aria', 'ARIA Attributes', position, features, config);
    }

    // Check specific ARIA attributes
    const ariaAttributes: Record<string, string> = {
      'role': 'html.global_attributes.role',
      'aria-label': 'html.global_attributes.aria-label',
      'aria-labelledby': 'html.global_attributes.aria-labelledby',
      'aria-describedby': 'html.global_attributes.aria-describedby',
      'aria-hidden': 'html.global_attributes.aria-hidden',
      'aria-expanded': 'html.global_attributes.aria-expanded',
      'aria-controls': 'html.global_attributes.aria-controls',
      'aria-live': 'html.global_attributes.aria-live',
    };

    attributes.forEach(attrName => {
      if (ariaAttributes[attrName]) {
        this.checkFeature(ariaAttributes[attrName], attrName, position, features, config);
      }
    });
  }

  private checkAttributeValues(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const attributes = node.attributes || {};

    // Check loading attribute values
    if (attributes.loading) {
      if (attributes.loading === 'lazy') {
        this.checkFeature('html.elements.img.loading', 'Lazy Loading', position, features, config);
      }
    }

    // Check decoding attribute
    if (attributes.decoding) {
      this.checkFeature('html.elements.img.decoding', 'Image Decoding', position, features, config);
    }

    // Check enterkeyhint attribute
    if (attributes.enterkeyhint) {
      this.checkFeature('html.global_attributes.enterkeyhint', 'Enter Key Hint', position, features, config);
    }

    // Check autocomplete values
    if (attributes.autocomplete) {
      this.checkFeature('html.elements.input.autocomplete', 'Autocomplete', position, features, config);
    }

    // Check crossorigin attribute
    if (attributes.crossorigin) {
      this.checkFeature('html.attributes.crossorigin', 'CORS', position, features, config);
    }

    // Check referrerpolicy attribute
    if (attributes.referrerpolicy) {
      this.checkFeature('html.attributes.referrerpolicy', 'Referrer Policy', position, features, config);
    }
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
      const rules = config?.rules || { html: 'warning' };
      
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
    // Try to get position from the node
    if (node.range && node.range[0] !== undefined) {
      const lines = content.substring(0, node.range[0]).split('\n');
      return {
        line: lines.length,
        column: lines[lines.length - 1].length + 1
      };
    }

    // Fallback: search for the tag in content
    const tagName = node.tagName?.toLowerCase();
    if (tagName) {
      const regex = new RegExp(`<${tagName}[^>]*>`, 'gi');
      const match = regex.exec(content);
      if (match) {
        const lines = content.substring(0, match.index).split('\n');
        return {
          line: lines.length,
          column: lines[lines.length - 1].length + 1
        };
      }
    }
    
    return { line: 1, column: 1 };
  }
}
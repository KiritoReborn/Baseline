/**
 * JavaScript/TypeScript Parser - Extracts JS features and checks Baseline compatibility
 */

import { parse } from '@babel/parser';
import * as t from '@babel/types';
import { baselineEngine } from '../core/baseline.js';
import type { FeatureUsage, Parser, BaselineConfig } from '../types.js';

export class JavaScriptParser implements Parser {
  name = 'javascript';
  extensions = ['.js', '.jsx', '.ts', '.tsx', '.mjs', '.cjs'];

  async parse(content: string, filePath: string, config?: BaselineConfig): Promise<FeatureUsage[]> {
    const features: FeatureUsage[] = [];
    
    try {
      const isTypeScript = /\.(ts|tsx)$/.test(filePath);
      
      const ast = parse(content, {
        sourceType: 'module',
        allowImportExportEverywhere: true,
        allowReturnOutsideFunction: true,
        plugins: [
          'jsx',
          'asyncGenerators',
          'bigInt',
          'classProperties',
          'decorators-legacy',
          'doExpressions',
          'dynamicImport',
          'exportDefaultFrom',
          'exportNamespaceFrom',
          'functionBind',
          'functionSent',
          'importMeta',
          'nullishCoalescingOperator',
          'numericSeparator',
          'objectRestSpread',
          'optionalCatchBinding',
          'optionalChaining',
          'throwExpressions',
          'topLevelAwait',
          ...(isTypeScript ? ['typescript'] : []),
        ],
      });

      this.walkAST(ast, features, content, config);
      
    } catch (error) {
      console.error(`Failed to parse JavaScript file ${filePath}:`, error);
    }

    return features;
  }

  private walkAST(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    if (!node || typeof node !== 'object') return;

    // Check different node types for features
    this.checkNodeFeatures(node, features, content, config);

    // Recursively walk child nodes
    Object.keys(node).forEach(key => {
      const child = node[key];
      if (Array.isArray(child)) {
        child.forEach(item => this.walkAST(item, features, content, config));
      } else if (child && typeof child === 'object' && child.type) {
        this.walkAST(child, features, content, config);
      }
    });
  }

  private checkNodeFeatures(node: any, features: FeatureUsage[], content: string, config?: BaselineConfig): void {
    const position = this.getPosition(node, content);

    switch (node.type) {
      case 'ArrowFunctionExpression':
        this.checkFeature('javascript.functions.arrow_functions', 'Arrow Functions', position, features, config);
        break;

      case 'ClassDeclaration':
      case 'ClassExpression':
        this.checkFeature('javascript.classes', 'Classes', position, features, config);
        break;

      case 'AsyncFunctionDeclaration':
      case 'AsyncFunctionExpression':
        this.checkFeature('javascript.statements.async_function', 'Async Functions', position, features, config);
        break;

      case 'AwaitExpression':
        this.checkFeature('javascript.operators.await', 'Await Operator', position, features, config);
        break;

      case 'SpreadElement':
        this.checkFeature('javascript.operators.spread', 'Spread Operator', position, features, config);
        break;

      case 'RestElement':
        this.checkFeature('javascript.functions.rest_parameters', 'Rest Parameters', position, features, config);
        break;

      case 'ObjectPattern':
        this.checkFeature('javascript.operators.destructuring_assignment', 'Destructuring Assignment', position, features, config);
        break;

      case 'ArrayPattern':
        this.checkFeature('javascript.operators.destructuring_assignment', 'Destructuring Assignment', position, features, config);
        break;

      case 'TemplateLiteral':
        this.checkFeature('javascript.grammar.template_literals', 'Template Literals', position, features, config);
        break;

      case 'TaggedTemplateExpression':
        this.checkFeature('javascript.grammar.template_literals', 'Tagged Template Literals', position, features, config);
        break;

      case 'ForOfStatement':
        this.checkFeature('javascript.statements.for_of', 'For...of Loop', position, features, config);
        break;

      case 'ImportDeclaration':
        this.checkFeature('javascript.statements.import', 'ES6 Imports', position, features, config);
        break;

      case 'ExportNamedDeclaration':
      case 'ExportDefaultDeclaration':
        this.checkFeature('javascript.statements.export', 'ES6 Exports', position, features, config);
        break;

      case 'NewExpression':
        this.checkNewExpressionFeatures(node, position, features, config);
        break;

      case 'CallExpression':
        this.checkCallExpressionFeatures(node, position, features, config);
        break;

      case 'MemberExpression':
        this.checkMemberExpressionFeatures(node, position, features, config);
        break;

      case 'BinaryExpression':
        this.checkBinaryExpressionFeatures(node, position, features, config);
        break;

      case 'UnaryExpression':
        this.checkUnaryExpressionFeatures(node, position, features, config);
        break;

      case 'OptionalMemberExpression':
      case 'OptionalCallExpression':
        this.checkFeature('javascript.operators.optional_chaining', 'Optional Chaining', position, features, config);
        break;

      case 'AssignmentExpression':
        if (node.operator === '??=') {
          this.checkFeature('javascript.operators.nullish_coalescing_assignment', 'Nullish Coalescing Assignment', position, features, config);
        }
        break;

      case 'LogicalExpression':
        if (node.operator === '??') {
          this.checkFeature('javascript.operators.nullish_coalescing', 'Nullish Coalescing', position, features, config);
        }
        break;
    }
  }

  private checkNewExpressionFeatures(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    if (t.isIdentifier(node.callee)) {
      const constructorName = node.callee.name;
      
      // Check for modern constructors
      const constructorFeatures: Record<string, string> = {
        'Promise': 'javascript.builtins.Promise',
        'Map': 'javascript.builtins.Map',
        'Set': 'javascript.builtins.Set',
        'WeakMap': 'javascript.builtins.WeakMap',
        'WeakSet': 'javascript.builtins.WeakSet',
        'Symbol': 'javascript.builtins.Symbol',
        'Proxy': 'javascript.builtins.Proxy',
        'BigInt': 'javascript.builtins.BigInt',
      };

      if (constructorFeatures[constructorName]) {
        this.checkFeature(constructorFeatures[constructorName], `new ${constructorName}()`, position, features, config);
      }
    }
  }

  private checkCallExpressionFeatures(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    if (t.isMemberExpression(node.callee)) {
      const obj = node.callee.object;
      const prop = node.callee.property;
      
      if (t.isIdentifier(obj) && t.isIdentifier(prop)) {
        // Check for array methods
        if (obj.name === 'Array' || this.isArrayLike(obj)) {
          this.checkArrayMethods(prop.name, position, features, config);
        }
        
        // Check for object methods
        if (obj.name === 'Object') {
          this.checkObjectMethods(prop.name, position, features, config);
        }
        
        // Check for string methods
        if (this.isStringLike(obj)) {
          this.checkStringMethods(prop.name, position, features, config);
        }
      }
    }
  }

  private checkMemberExpressionFeatures(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    if (t.isIdentifier(node.object) && t.isIdentifier(node.property)) {
      // Check for global objects and their properties
      const globalFeatures: Record<string, Record<string, string>> = {
        'globalThis': {
          'globalThis': 'javascript.builtins.globalThis',
        },
        'Intl': {
          'Collator': 'javascript.builtins.Intl.Collator',
          'DateTimeFormat': 'javascript.builtins.Intl.DateTimeFormat',
          'NumberFormat': 'javascript.builtins.Intl.NumberFormat',
          'RelativeTimeFormat': 'javascript.builtins.Intl.RelativeTimeFormat',
        },
      };

      const objName = node.object.name;
      const propName = node.property.name;
      
      if (globalFeatures[objName] && globalFeatures[objName][propName]) {
        this.checkFeature(globalFeatures[objName][propName], `${objName}.${propName}`, position, features, config);
      }
    }
  }

  private checkBinaryExpressionFeatures(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    switch (node.operator) {
      case '**':
        this.checkFeature('javascript.operators.exponentiation', 'Exponentiation Operator', position, features, config);
        break;
    }
  }

  private checkUnaryExpressionFeatures(node: any, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    // Check for typeof with BigInt
    if (node.operator === 'typeof' && this.containsBigInt(node.argument)) {
      this.checkFeature('javascript.builtins.BigInt', 'BigInt', position, features, config);
    }
  }

  private checkArrayMethods(methodName: string, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const arrayMethods: Record<string, string> = {
      'find': 'javascript.builtins.Array.find',
      'findIndex': 'javascript.builtins.Array.findIndex',
      'includes': 'javascript.builtins.Array.includes',
      'flat': 'javascript.builtins.Array.flat',
      'flatMap': 'javascript.builtins.Array.flatMap',
      'from': 'javascript.builtins.Array.from',
      'of': 'javascript.builtins.Array.of',
    };

    if (arrayMethods[methodName]) {
      this.checkFeature(arrayMethods[methodName], `Array.prototype.${methodName}`, position, features, config);
    }
  }

  private checkObjectMethods(methodName: string, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const objectMethods: Record<string, string> = {
      'assign': 'javascript.builtins.Object.assign',
      'entries': 'javascript.builtins.Object.entries',
      'values': 'javascript.builtins.Object.values',
      'keys': 'javascript.builtins.Object.keys',
      'fromEntries': 'javascript.builtins.Object.fromEntries',
    };

    if (objectMethods[methodName]) {
      this.checkFeature(objectMethods[methodName], `Object.${methodName}`, position, features, config);
    }
  }

  private checkStringMethods(methodName: string, position: any, features: FeatureUsage[], config?: BaselineConfig): void {
    const stringMethods: Record<string, string> = {
      'includes': 'javascript.builtins.String.includes',
      'startsWith': 'javascript.builtins.String.startsWith',
      'endsWith': 'javascript.builtins.String.endsWith',
      'repeat': 'javascript.builtins.String.repeat',
      'padStart': 'javascript.builtins.String.padStart',
      'padEnd': 'javascript.builtins.String.padEnd',
      'trimStart': 'javascript.builtins.String.trimStart',
      'trimEnd': 'javascript.builtins.String.trimEnd',
    };

    if (stringMethods[methodName]) {
      this.checkFeature(stringMethods[methodName], `String.prototype.${methodName}`, position, features, config);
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
      const rules = config?.rules || { javascript: 'warning' };
      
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
        column: node.loc.start.column + 1
      };
    }
    
    return { line: 1, column: 1 };
  }

  private isArrayLike(node: any): boolean {
    // Simple heuristic to detect array-like objects
    return t.isIdentifier(node) && /array|list|items/i.test(node.name);
  }

  private isStringLike(node: any): boolean {
    // Simple heuristic to detect string-like objects
    return t.isIdentifier(node) && /string|text|str/i.test(node.name);
  }

  private containsBigInt(node: any): boolean {
    // Check if node contains BigInt literal
    return t.isBigIntLiteral(node) || 
           (t.isCallExpression(node) && 
            t.isIdentifier(node.callee) && 
            node.callee.name === 'BigInt');
  }
}
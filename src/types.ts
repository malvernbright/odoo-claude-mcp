// Type definitions for Odoo operations

export interface OdooRecord {
  id: number;
  [key: string]: any;
}

export interface OdooDomain {
  field: string;
  operator: '=' | '!=' | '>' | '>=' | '<' | '<=' | 'like' | 'ilike' | 'in' | 'not in' | 'child_of' | 'parent_of';
  value: any;
}

export interface SearchOptions {
  offset?: number;
  limit?: number;
  order?: string;
}

export interface FieldDefinition {
  string: string;
  type: 'char' | 'text' | 'integer' | 'float' | 'boolean' | 'date' | 'datetime' | 'many2one' | 'one2many' | 'many2many' | 'selection' | 'binary';
  required?: boolean;
  'readonly'?: boolean;
  help?: string;
  selection?: Array<[string | number, string]>;
  relation?: string;
}

export interface ModuleInfo {
  id: number;
  name: string;
  shortdesc: string;
  state: 'uninstalled' | 'installed' | 'to upgrade' | 'to remove' | 'to install';
  installed_version?: string;
  author?: string;
  summary?: string;
}

export interface VersionInfo {
  server_version: string;
  server_version_info: number[];
  server_serie: string;
  protocol_version: number;
}

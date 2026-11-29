// The bundler resolves CSS Modules, not the type checker, so this is all the
// compiler knows. A missing class is a bundling error, not a runtime undefined.
declare module "*.module.css" {
  const classes: { readonly [key: string]: string };
  export default classes;
}

/** A plain stylesheet imported for its side effects only. */
declare module "*.css";

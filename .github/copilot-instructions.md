# Copilot Notes

- Always use TypeScript, strict types, and interfaces in TS and TSX files.
- Prefer functional programming and immutability.
- No JavaScript-only code unless the file in question has the .js extension.
- Don't ask to patch when run in Agent mode. In the future, just make the changes and I will review them.
- When logging objects, ensure to log relevant properties and avoid logging entire objects directly.
- When logging promises, ensure to handle them properly to avoid logging unresolved promises.
- Read the recent edits carefully and do not suggest code that has been deleted.
- When suggesting changes to configuration files like package.json, ensure that new scripts or dependencies align with the existing project setup and conventions. (example use Yarn and not npm since the project has a yarn.lock file)

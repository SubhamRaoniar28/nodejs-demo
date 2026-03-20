# Learning Log

This file records each command and project action performed while building this repository, so you can trace how the service was created and why each change exists.

## 2026-03-19

1. Inspected the workspace with `ls -la` to confirm the current repository contents.
2. Listed files with `find . -maxdepth 2 -type f | sort` to verify only `AGENTS.md` existed.
3. Checked the local Node.js version with `node -v` and confirmed `v24.14.0`.
4. Checked the local npm version with `npm -v` and confirmed `11.11.1`.
5. Created `LEARNING.md` to maintain an ongoing record of every command and change.
6. Created the initial service directory structure with `mkdir -p employee-service/src/config employee-service/src/controllers employee-service/src/middlewares employee-service/src/routes employee-service/src/services employee-service/src/utils employee-service/tests`.
7. Initialized the Node.js package in `employee-service` with `npm init -y`.
8. Attempted to install runtime dependencies with `npm install express cors helmet morgan dotenv zod`.
9. Attempted to install development dependencies with `npm install -D nodemon eslint prettier jest supertest eslint-config-prettier`.
10. Listed the generated service files with `find employee-service -maxdepth 3 -type f | sort`.
11. Read the existing repository instructions with `cat AGENTS.md` before updating them.
12. Replaced the default Node package metadata with a production-style `employee-service/package.json`, including scripts, dependencies, Jest config, and engine constraints.
13. Added baseline project files: `employee-service/.gitignore`, `employee-service/.env.example`, `employee-service/.prettierrc.json`, `employee-service/eslint.config.js`, and `employee-service/README.md`.
14. Added the application scaffold in `employee-service/src/` with config loading, route registration, controllers, service logic, middleware, and error handling.
15. Added `employee-service/tests/app.test.js` with Jest and Supertest coverage for health and employee creation endpoints.
16. Updated `AGENTS.md` so future sessions must maintain `LEARNING.md` and preserve real-world Node.js structure, standards, and practices.
17. Updated `employee-service/package.json` to include `@eslint/js` and `globals` for the ESLint flat config.
18. Verified the generated repository state with `ls -la`, `find employee-service -maxdepth 2 -type d | sort`, and `ls -la employee-service`.
19. Requested an unrestricted install of runtime dependencies with `npm install express cors helmet morgan dotenv zod`; npm resolved the full dependency tree from `package.json`, created `node_modules`, and reported `0 vulnerabilities`.
20. Updated several handlers to prefix intentionally unused Express parameters with `_` so ESLint passes cleanly.
21. Ran `npm run lint` inside `employee-service` and confirmed ESLint passed.
22. Ran `npm test` inside the sandbox; it failed with `EPERM` because Supertest could not bind a local port in the restricted environment.
23. Re-ran `npm test` with elevated permissions and confirmed both Jest tests passed.
24. Reset the repository with `rm -rf employee-service AGENTS.md` so the project goes back to a step-by-step learning flow.
25. New project rule for this repository: keep changes small, create files only when explicitly requested, and do not build large sections of the app without user instruction.
26. Checked the remaining files with `find . -maxdepth 2 -type f | sort`.
27. Removed `.DS_Store` with `rm -f .DS_Store` so only `LEARNING.md` remains.
28. Restored `AGENTS.md` with project-specific instructions: step-by-step Node.js learning flow, mandatory `LEARNING.md` updates, and no large unsolicited scaffolding.

## 2026-03-20

1. Listed the current repository files with `rg --files` to confirm the starting state for this session.
2. Read `LEARNING.md` to continue the project log in chronological order.
3. Read `package.json` after the user ran `npm init -y` and confirmed npm created the initial Node.js project metadata file in the repository root.
4. Updated `LEARNING.md` to record the `npm init -y` step and the session checks that were performed around it.
5. Read the current repository file list with `rg --files`, read `package.json`, and read `LEARNING.md` again after the user installed `express` and `nodemon`.
6. Confirmed `package.json` now includes `express` in `dependencies` and `nodemon` in `devDependencies`.
7. Created `index.js` with a minimal Express server that responds to `GET /` with `Employee service is running` and listens on port `3000`.
8. Updated `LEARNING.md` to record the dependency check and the new `index.js` file.
9. Checked for an existing `.gitignore` with `rg --files -g '.gitignore'` and confirmed none existed.
10. Created `.gitignore` with essential Node.js ignore rules for `node_modules`, environment files, npm debug logs, and `.DS_Store`.
11. Updated `LEARNING.md` to record the `.gitignore` check and creation.
12. Read `package.json` and `LEARNING.md` before adding npm scripts so the next change stays small and accurate.
13. Updated `package.json` to add `"start": "node index.js"` and `"dev": "nodemon index.js"` while keeping the default test script unchanged.
14. Updated `LEARNING.md` to record the new npm scripts.

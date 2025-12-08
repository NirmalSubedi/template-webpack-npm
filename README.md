# Template
Webpack and npm dev environment template.

## Contains 
- webpack config file split into common, development, and production
- webpage merge to combine common and dev/prod config file
- npm scripts:
    - __build__: webpack bundles code in production mode
    - __chrome__: open instance of chrome in linux container @http://localhost:8080 
    - __start__: dev server gets served on (@http://localhost:8080) and runs __chrome__ script in parallel
    - __deploy__: git shortcut for deploying distribution to github pages in gh-pages branch
- webpack dev server
- html plugin to parse output from string to code
- style & css loader to parse css files
- html loader to parse html images
- __blank__ template html
- __some styles__ in styles css
- __linked__ JavaScript files with _index.js_ as entry point with code that tests proper linking
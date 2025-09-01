# Steps to create react app without using vite, CRA

- Initialize project - npm init

- install react library - npm install react react-dom

- install webpack bundler and babel transpiler - 
  npm install -D webpack webpack-cli webpack-dev-server \
  @babel/core babel-loader @babel/preset-env @babel/preset-react 

- Add scripts key in package.json to build and run the app.
  "scripts": {
    "dev": "webpack serve ", // to run the app --> we can use --mode to defined dev, prod environments
    "build": "webpack", // to build the app
  }

- Run the app using - npm run dev
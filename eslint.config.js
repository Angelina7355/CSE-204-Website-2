import prettier from "eslint-config-prettier";
import reactRecommended from "eslint-plugin-react/configs/recommended.js";
import reactPlugin from "eslint-plugin-react";
import babelParser from "@babel/eslint-parser"; // So ESLint correctly parses JSX files

export default [
    {
        ...reactRecommended,
        plugins: { react: reactPlugin },
        files: ["**/*.{js,jsx}"],
        languageOptions: {
            parser: babelParser,
            parserOptions: {
                requireConfigFile: false,
                babelOptions: {
                    presets: ["@babel/preset-react"]
                }
            },
            ecmaVersion: 2021,
            sourceType: "module",
            globals: {
                console: "readonly", // Remove 'not defined' error for browser globals like console, document, window, etc.
                document: "readonly",
                window: "readonly",
                navigator: "readonly",
                React: "readonly",
                ReactDOM: "readonly"
            }
        },
        rules: {
            ...reactRecommended.rules,
            semi: ["error", "always"], // Require semicolons
            "no-undef": "error", // Error on undeclared variables
            "no-unused-vars": "warn", // Warn about unused variables
            eqeqeq: ["error", "always"], // Require === and !==
            "no-extra-semi": "error", // Disallow unnecessary semicolons
            "no-console": "off", // Allow console.log (set to "warn" to discourage)
            curly: "error", // Require curly braces for all control statements
            "no-redeclare": "error", // Disallow variable redeclaration
            "no-var": "error", // Require let/const instead of var
            "prefer-const": "warn", // Suggest const if variable is never reassigned
            quotes: ["error", "double"], // Enforce double quotes
            indent: ["error", 4, { SwitchCase: 1 }], // Enforce 4-space indentation and allows cases to be indented within switch statements
            //"indent": ["error", 4, { SwitchCase: 0 }],
            //"indent": ["error", "tab"],          // Enforce tab indentation
            "comma-dangle": ["error", "never"], // Disallow trailing commas
            "no-unused-expressions": "warn",
            "no-const-assign": "error",

            // React/JSX-specific rules:
            "react/jsx-uses-react": "off", // Not needed for React 17+
            "react/jsx-uses-vars": "warn",
            "react/jsx-no-undef": "error",
            "react/jsx-no-duplicate-props": "error",
            "react/jsx-no-target-blank": "warn",
            "react/jsx-no-comment-textnodes": "warn",
            "react/jsx-key": "warn",
            "react/jsx-pascal-case": "warn",
            "react/no-unknown-property": "error", // This will warn about 'for' instead of 'htmlFor'
            "react/react-in-jsx-scope": "off"
        }
    },
    prettier
    //...prettier // Disable ESLint formatting rules that conflict with Prettier
];

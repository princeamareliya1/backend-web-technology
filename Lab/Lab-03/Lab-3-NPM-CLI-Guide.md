# Backend Web Technology — Lab 03
## Practice NPM CLI Commands

**Course:** 2501CS402 – Backend Web Technology  
**Lab:** 03  
**Topic:** Practice NPM CLI commands

---

## 1. Aim

To create a Node.js project and practise common npm commands for initializing a project, installing packages, updating packages, uninstalling packages, and viewing installed packages.

## 2. What you need before starting

Make sure **Node.js** and **npm** are installed on your computer.

Open Command Prompt, PowerShell, or the VS Code terminal and check:

```bash
node -v
npm -v
```

- `node -v` displays the installed Node.js version.
- `npm -v` displays the installed npm version.
- npm is installed along with Node.js in the standard Node.js installation.

If both commands display version numbers, you are ready to continue.

> **Important:** Run the commands below in the terminal, not inside the Node.js console. If your terminal shows `>`, you may be inside the Node.js console. Type `.exit` and press Enter to leave it.

---

## 3. Create a project folder

### Practical 1: Create a new folder named `npm-lab-1` and initialize a Node project using npm.

**Step 1 — Move to the location where you want to create the project.**

For example, to create it inside the Desktop:

```bash
cd Desktop
```

If you want to use another location, move to that location instead.

**Step 2 — Create the folder.**

```bash
mkdir npm-lab-1
```

`mkdir` means **make directory**. It creates a new folder named `npm-lab-1`.

**Step 3 — Enter the folder.**

```bash
cd npm-lab-1
```

All the following project commands should be executed from inside this folder.

**Step 4 — Initialize the Node.js project.**

```bash
npm init
```

This starts an interactive setup. npm asks you a series of questions and uses your answers to create a file named `package.json`.

### What does `npm init` ask?

| Prompt | Meaning | Example answer |
|---|---|---|
| `package name` | Name of your project/package. Use lowercase letters and hyphens where possible. | `npm-lab-1` |
| `version` | Current version of your project. | `1.0.0` |
| `description` | A short explanation of the project. | `Practice npm commands` |
| `entry point` | Main JavaScript file from which the application starts. | `index.js` |
| `test command` | Command that should run the project's tests. | Press Enter if you have no test command yet |
| `git repository` | URL of the Git repository, if the project is stored online using Git. | Press Enter if not applicable |
| `keywords` | Words that describe the project and help people find it. | `npm, node, lab` |
| `author` | Name of the project creator. | Your name |
| `license` | License describing how others may use the project. | `ISC` or press Enter for the default |
| `type` (if shown) | Controls how Node.js interprets `.js` files. | Use the suggested default unless your project needs a specific module system |

At the end, npm displays the information it is going to put in `package.json` and asks for confirmation. Press Enter to accept it, or type `yes` if prompted.

**What is `package.json`?**

It is the main configuration file of a Node.js project. It stores project information, scripts, and details about the packages the project depends on. npm uses it to manage the project.

**Step 5 — Check the folder.**

```bash
dir
```

You should see:

```text
package.json
```

Your project is now initialized.

---

## 4. Difference between `npm init` and `npm init -y`

### Practical 2: Compare `npm init` and `npm init -y`.

Both commands initialize a Node.js project and create a `package.json` file. The difference is how the project details are collected.

### A. Interactive initialization

```bash
npm init
```

- npm asks questions one by one.
- You can enter or change the project details.
- It is useful when you want to customize the project information.

### B. Automatic initialization

```bash
npm init -y
```

- `-y` means **yes to all default values**.
- npm does not ask the setup questions.
- It creates `package.json` immediately using default values.
- It is useful when you want to initialize a project quickly.

### Comparison

| `npm init` | `npm init -y` |
|---|---|
| Interactive | Automatic |
| Asks questions | Uses default values |
| Allows you to customize details during setup | Creates the file quickly |
| Takes a little more time | Takes less time |

**Try it:** You have already initialized `npm-lab-1` using `npm init`. To see `npm init -y` in action, create a separate practice folder:

```bash
cd ..
mkdir npm-init-y-demo
cd npm-init-y-demo
npm init -y
```

Open the new `package.json` and observe the automatically generated values.

---

## 5. Install packages

A **package** is reusable code that another developer has created and published. Instead of writing every feature yourself, you can install a package and use its functionality in your project.

npm is the package manager used to install and manage packages in Node.js projects.

### Local installation vs global installation

- **Local installation:** Installs a package inside the current project. It is recorded in the project's `package.json` and package files are stored in `node_modules`.
- **Global installation:** Installs a package so its command can generally be used from different project folders on the computer. It is not added as a dependency of the current project.

### Practical 3: Install the package named `cors` using npm.

Run this command inside `npm-lab-1`:

```bash
npm install cors
```

**What is CORS?**

CORS stands for **Cross-Origin Resource Sharing**. It is a mechanism that allows a browser-based application from one origin (such as a frontend running on a different port) to request resources from another origin (such as a backend API), when the server permits it.

**Why install it?**

It is commonly used in backend applications to configure which frontend origins are allowed to access an API. This lab installs it to practise installing a package; you do not need to write a server to complete this practical.

**What happens after installation?**

- npm downloads the package.
- A `node_modules` folder is created if it does not already exist.
- npm records `cors` in the `dependencies` section of `package.json`.
- npm creates or updates `package-lock.json`, which records the resolved dependency versions.

Check your folder:

```bash
dir
```

You should now see `node_modules`, `package.json`, and `package-lock.json`.

### Practical 4: Install `nodemon` globally using npm.

```bash
npm install -g nodemon
```

**What is Nodemon?**

Nodemon is a development utility that watches Node.js application files and automatically restarts the application when it detects changes.

**Why install it globally?**

A global installation makes the `nodemon` command available from different project folders, rather than installing a separate copy for every project.

Check whether it is available:

```bash
nodemon -v
```

If a version number appears, the installation is successful.

> **Note:** The `-g` option means global. Do not confuse it with a normal local installation.

### Practical 5: Install Express with version `4.21.1` locally.

Run:

```bash
npm install express@4.21.1
```

**What is Express?**

Express is a web framework for Node.js. It helps developers create web servers and APIs and define routes such as `/`, `/about`, and `/students`.

**Why install it?**

It provides a simpler way to build a backend web server than handling every HTTP request manually. In this practical, the main purpose is to practise installing a particular package version.

**What does `@4.21.1` mean?**

It tells npm to install Express version `4.21.1`, rather than choosing a version without a specified version number.

Check the installed version:

```bash
npm list express
```

You should see Express `4.21.1` in the output.

---

## 6. Update an installed package

### Practical 6: Update the previously installed old version of Express.

You installed Express version `4.21.1`. Now update it.

Run:

```bash
npm install express@latest
```

This asks npm to install the latest published version of Express and update the project dependency information.

Check the version:

```bash
npm list express
```

The output should show the version now installed. The exact latest version can change over time.

**Another command to understand:**

```bash
npm update express
```

This updates Express according to the version range recorded in `package.json`. For example, a dependency range such as `^4.21.1` allows compatible updates within the Express 4 major version; it does not automatically move to Express 5.

**Remember the difference:**

- `npm install express@latest` — explicitly requests the latest published Express version.
- `npm update express` — updates the package within the version range allowed by the project.

---

## 7. Uninstall packages

### Practical 7: Uninstall all packages that are locally installed in this lab.

First, see the locally installed top-level packages:

```bash
npm list --depth=0
```

You should find packages such as `cors` and `express`.

Uninstall them:

```bash
npm uninstall cors express
```

**What does `npm uninstall` do?**

It removes the named local package from the project, updates `package.json`, and updates `package-lock.json`.

Check again:

```bash
npm list --depth=0
```

The locally installed `cors` and `express` packages should no longer appear as direct dependencies.

> **Important:** This command removes the packages from this project. It does not uninstall Node.js or npm. npm may also remove dependency packages that are no longer needed by the project.

### Practical 8: Uninstall the globally installed `nodemon` package.

Run:

```bash
npm uninstall -g nodemon
```

- `uninstall` removes a package.
- `-g` tells npm that the package was installed globally.

Check:

```bash
nodemon -v
```

After successful removal, the command should no longer be available (unless another installation of Nodemon exists elsewhere on your system).

---

## 8. Install multiple packages using `package.json`

### Practical 9: Practise installing multiple packages using `package.json`.

The `package.json` file keeps track of the packages required by a project. When packages are installed with npm, their names and version ranges are recorded in its `dependencies` section.

**Step 1 — Make sure you are inside `npm-lab-1`.**

```bash
cd ..
cd npm-lab-1
```

If you are already in that folder, do not run these navigation commands again.

**Step 2 — Install multiple packages in one command.**

```bash
npm install cors express
```

This installs both packages locally and records them in `package.json`.

**Step 3 — Open `package.json`.**

You should find a `dependencies` section containing entries for `cors` and `express`. The exact version ranges may differ depending on the versions available when you run the command.

**Step 4 — Install packages from an existing `package.json`.**

If a project already has a `package.json` that lists its dependencies, run:

```bash
npm install
```

npm reads the dependency information and installs the required packages into `node_modules`.

This is useful when someone shares a Node.js project with you. Usually, you receive the source code and package files, then run `npm install` to install the project's dependencies.

**Important:** Do not delete `package.json` before running `npm install`. It contains the dependency information npm needs.

---

## 9. Detailed note on `package.json`

### Practical 10: Write a detailed note on `package.json`.

`package.json` is a JSON (JavaScript Object Notation) file that contains information about a Node.js project. It is created using `npm init` and is used by npm to manage project metadata, scripts, and dependencies.

### Why is `package.json` important?

1. **Project information:** Stores the name, version, description, author, and license.
2. **Dependency management:** Records the packages required by the project.
3. **Scripts:** Stores commands that can be executed using `npm run`.
4. **Project sharing:** Helps another developer install the same project's required packages using `npm install`.
5. **Configuration:** Stores other project settings, such as the module type.

### Common fields in `package.json`

| Field | Purpose |
|---|---|
| `name` | Name of the project/package. |
| `version` | Current project version. |
| `description` | Short explanation of the project. |
| `main` | Main entry file for the package. |
| `scripts` | Commands that can be run using npm. |
| `keywords` | Search-related words describing the package. |
| `author` | Creator or maintainer of the project. |
| `license` | License under which the package is distributed. |
| `type` | Determines how Node.js interprets `.js` files (`commonjs` or `module`). |
| `dependencies` | Packages required by the application at runtime. |
| `devDependencies` | Packages used mainly during development, such as testing or development tools. |

### Example

A simplified `package.json` may look like this:

```json
{
  "name": "npm-lab-1",
  "version": "1.0.0",
  "description": "Practice npm commands",
  "main": "index.js",
  "scripts": {
    "start": "node index.js"
  },
  "keywords": ["npm", "node", "lab"],
  "author": "Student",
  "license": "ISC",
  "dependencies": {
    "cors": "^2.8.5",
    "express": "^4.21.1"
  }
}
```

*This is an illustrative example. Your actual file may contain different versions and fields.*

### What are `dependencies` and `devDependencies`?

- **dependencies:** Packages needed by the application when it runs. For example, Express may be a runtime dependency of a web server.
- **devDependencies:** Packages mainly needed while developing, testing, or building the application. For example, a test runner can be a development dependency.

Commands:

```bash
npm install express
```

Installs Express as a regular dependency.

```bash
npm install jest --save-dev
```

Installs Jest as a development dependency.

### What is `package-lock.json`?

`package-lock.json` is another file created or updated by npm when dependencies are installed. It records the exact resolved package versions and dependency information, helping different installations use consistent dependency versions.

**Difference:**

| `package.json` | `package-lock.json` |
|---|---|
| Describes the project and its dependency requirements. | Records the exact dependency resolution made by npm. |
| Can contain version ranges. | Records specific resolved versions. |
| Also stores scripts and project metadata. | Mainly stores dependency installation details. |

### What is `node_modules`?

`node_modules` is the folder where npm stores installed packages and their dependencies. It can become large, so it is normally not uploaded to Git repositories. A developer can recreate it by running `npm install` using the project's package files.

---

## 10. List all locally installed packages

### Practical 11: List all local packages.

Make sure your terminal is inside the `npm-lab-1` folder.

Run:

```bash
npm list
```

This displays the installed dependency tree, including nested dependencies.

For a shorter list showing only top-level packages:

```bash
npm list --depth=0
```

**What does `--depth=0` mean?**

It limits the displayed dependency tree to the top level. It does not list every nested dependency.

To list globally installed packages, use:

```bash
npm list -g --depth=0
```

Remember:

- `npm list` — lists local packages.
- `npm list --depth=0` — lists local top-level packages.
- `npm list -g --depth=0` — lists global top-level packages.

---

## 11. Important npm commands — quick revision

| Command | Use |
|---|---|
| `node -v` | Check Node.js version. |
| `npm -v` | Check npm version. |
| `npm init` | Initialize a project interactively. |
| `npm init -y` | Initialize a project using default values. |
| `npm install cors` | Install a package locally. |
| `npm install -g nodemon` | Install a package globally. |
| `npm install express@4.21.1` | Install a specific package version. |
| `npm install express@latest` | Install the latest published version of Express. |
| `npm update express` | Update Express within the allowed version range. |
| `npm uninstall cors` | Uninstall a local package. |
| `npm uninstall -g nodemon` | Uninstall a global package. |
| `npm install cors express` | Install multiple packages in one command. |
| `npm install` | Install dependencies listed in `package.json`. |
| `npm list` | List local packages and their dependency tree. |
| `npm list --depth=0` | List local top-level packages. |
| `npm list -g --depth=0` | List global top-level packages. |

---

## 12. Common problems and solutions

### Problem 1: `npm` is not recognized

**Reason:** Node.js/npm may not be installed correctly, or the installation folder may not be included in the system PATH.

**Try:**
1. Install or repair Node.js using the official Node.js installer.
2. Close and reopen the terminal.
3. Run `node -v` and `npm -v` again.

### Problem 2: The folder already exists

If `mkdir npm-lab-1` reports that the folder already exists, do not create another one. Enter it:

```bash
cd npm-lab-1
```

### Problem 3: You are in the wrong directory

Check your current directory:

```bash
cd
```

In PowerShell, you can also use:

```powershell
Get-Location
```

Move into the project folder before running local package commands.

### Problem 4: Permission error during global installation

A global package installation may require permission depending on how Node.js was installed and how the computer is configured. Use a terminal with the appropriate permissions or configure npm's global package directory according to your system setup. Do not change permissions on random system folders.

### Problem 5: Package version is different

Package versions change over time. Use:

```bash
npm list express
```

to check the version installed in your project. Use `npm view express versions` if you need to inspect published versions.

---

## 13. Lab completion checklist

Use this checklist to confirm that you have practised every item in Lab 03.

- [ ] Created the `npm-lab-1` folder.
- [ ] Initialized the project using `npm init`.
- [ ] Compared `npm init` with `npm init -y`.
- [ ] Installed `cors` locally.
- [ ] Installed `nodemon` globally.
- [ ] Installed Express version `4.21.1` locally.
- [ ] Updated the installed Express version.
- [ ] Uninstalled the locally installed packages.
- [ ] Uninstalled global `nodemon`.
- [ ] Practised installing multiple packages.
- [ ] Studied the fields and purpose of `package.json`.
- [ ] Listed local packages using npm.

**End of Lab 03**

> **Lab focus:** This practical is about understanding and executing npm CLI commands. You do not need to build an Express server or write application code for this lab. Concentrate on running each command, observing the changes in `package.json`, `package-lock.json`, and `node_modules`, and understanding whether a package is installed locally or globally.

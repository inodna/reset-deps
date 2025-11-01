import { cwd } from "node:process";
import path from "node:path";
import * as fs from "node:fs";

export const minorPatchToZero = (version) => {
  const match = version.match(/^([~^]?)(\d+)(?:\.(\d+))?(?:\.(\d+))?/);
  if (!match) return version;
  const prefix = match[1] || "";
  const major = match[2];
  return `${prefix}${major}.0.0`;
};

export const resetDeps = () => {
  const packageFilename = "package.json";
  const dependencies = "dependencies";
  const currentDirectory = cwd();
  const packagePath = path.join(currentDirectory, packageFilename);

  if (!fs.existsSync(packagePath)) {
    console.error(`No ${packageFilename} found in current directory`);
    process.exit(1);
  }

  const packageObject = JSON.parse(fs.readFileSync(packagePath, "utf8"));
  if (!packageObject[dependencies]) {
    console.error(`No ${dependencies} found in ${packageFilename}`);
    process.exit(1);
  }

  for (const dependency in packageObject[dependencies]) {
    packageObject[dependencies][dependency] = minorPatchToZero(
      packageObject[dependencies][dependency]
    );
  }

  fs.writeFileSync(
    packagePath,
    JSON.stringify(packageObject, null, 2) + "\n",
    "utf8"
  );

  console.log("Dependencies reset successfully");
};

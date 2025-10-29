module.exports = {
  apps: [{
    name: "smart-frontend",
    script: "node_modules/next/dist/bin/next",
    args: "start -p 4086",
    cwd: "./",
    env: { 
      NODE_ENV: "production" 
    }
  }]
}

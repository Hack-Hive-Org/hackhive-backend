const Docker = require("dockerode");
const docker = new Docker({ socketPath: "/var/run/docker.sock" });

async function listContainers() {
  const containers = await docker.listContainers({ all: true });
  console.log(containers);
}

listContainers();

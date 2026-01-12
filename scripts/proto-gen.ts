import { readdirSync, rmSync, mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const PROTO_DIR = resolve(process.env.PROTO_DIR ?? "../protos");
const OUT_DIR = resolve("src/lib/grpc");

const PROTOC = resolve(
    "node_modules/.bin/grpc_tools_node_protoc"
);

const TS_PROTO_PLUGIN = resolve(
    "node_modules/.bin/protoc-gen-ts_proto"
);

// clean
rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });

// find all .proto files
const protoFiles = readdirSync(PROTO_DIR).filter((f) =>
    f.endsWith(".proto")
);

if (protoFiles.length === 0) {
    console.log("No .proto files found");
    process.exit(0);
}

for (const file of protoFiles) {
    const protoPath = join(PROTO_DIR, file);

    console.log(`Generating: ${file}`);

    const result = spawnSync(
        PROTOC,
        [
            `--plugin=protoc-gen-ts_proto=${TS_PROTO_PLUGIN}`,
            `--ts_proto_out=${OUT_DIR}`,
            "--ts_proto_opt=outputServices=nice-grpc,outputServices=generic-definitions,useExactTypes=false",
            `--proto_path=${PROTO_DIR}`,
            protoPath,
        ],
        {
            stdio: "inherit",
        }
    );

    if (result.status !== 0) {
        process.exit(result.status ?? 1);
    }
}


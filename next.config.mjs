import fs from "node:fs";

// Only apply readlink normalization on Windows (to handle exFAT filesystem edge-cases)
// On Linux/macOS/Vercel environments, this is completely bypassed.
if (process.platform === "win32") {
  const patchSync = (orig) => function (p, opts) {
    try {
      return orig.call(fs, p, opts);
    } catch (e) {
      if (e && (e.code === "EISDIR" || e.code === "UNKNOWN")) {
        const err = new Error(`EINVAL: invalid argument, readlink '${p}'`);
        err.code = "EINVAL";
        err.errno = -4071;
        err.syscall = "readlink";
        err.path = p;
        throw err;
      }
      throw e;
    }
  };

  const patchAsync = (orig) => function (p, opts, cb) {
    if (typeof opts === "function") {
      cb = opts;
      opts = undefined;
    }
    return orig.call(fs, p, opts, (e, res) => {
      if (e && (e.code === "EISDIR" || e.code === "UNKNOWN")) {
        const err = new Error(`EINVAL: invalid argument, readlink '${p}'`);
        err.code = "EINVAL";
        err.errno = -4071;
        err.syscall = "readlink";
        err.path = p;
        return cb(err);
      }
      cb(e, res);
    });
  };

  fs.readlinkSync = patchSync(fs.readlinkSync);
  fs.readlink = patchAsync(fs.readlink);
  if (fs.promises) {
    const origPromises = fs.promises.readlink;
    fs.promises.readlink = async function (p, opts) {
      try {
        return await origPromises.call(fs.promises, p, opts);
      } catch (e) {
        if (e && (e.code === "EISDIR" || e.code === "UNKNOWN")) {
          const err = new Error(`EINVAL: invalid argument, readlink '${p}'`);
          err.code = "EINVAL";
          err.errno = -4071;
          err.syscall = "readlink";
          err.path = p;
          throw err;
        }
        throw e;
      }
    };
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;

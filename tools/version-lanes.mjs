/* THE VERSION SHAPES THE TWO LANES ARE BUILT ON, pure and importable so the
   rule can be unit-tested without running the whole gate (the sri-context.mjs
   pattern, and for the same reason: a check that only reads files cannot be
   exercised on a case the working tree does not currently hold).

   A PACKAGE version is what client/ and mcp/ declare and what gets published:
   it may carry a semver pre-release suffix (`2.36.0-rc.1`), because that is the
   candidate the `next` lane sends to npm's `next` tag. What a server ANNOUNCES
   to the field -- server/webroot/CLIENT_VERSION, MCP_VERSION -- and the
   server's own VERSION are STRICT x.y.z: a pre-release is never announced, the
   client's shape is three numbers and it refuses anything else on a site. */
export const STRICT = /^\d+\.\d+\.\d+$/;
export const PACKAGE = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

/* Classify an announced file against the package version it mirrors.

   'bad-shape'       the announced file is not strict x.y.z. A server must never
                     announce a pre-release: a client hearing one refuses it.
   'stable-mismatch' the package is a STABLE release, so the announced version
                     IS that release and must equal it -- the original rule, and
                     the one failure this check was written to catch (a file
                     that lies says nothing, so it needs a rule and not a
                     glance).
   'ok'              either they agree, or the package is a PRE-RELEASE in
                     flight. A pre-release is not announced (release.mjs leaves
                     the file untouched), so it legitimately still names the
                     LAST STABLE release -- a number the candidate version does
                     not reveal and this check must not demand. Its shape,
                     already checked, is all that can be asserted here.

   The last point is the whole correctness of the pre-release lane: comparing
   the announced file to the candidate's own base (e.g. 2.36.0 for 2.36.0-rc.1)
   would reject every real candidate, because the file still names the prior
   stable (2.35.0). */
export const classifyAnnounced = (announced, packageVersion) => {
    if (!STRICT.test(announced)) return 'bad-shape';
    if (STRICT.test(packageVersion) && announced !== packageVersion) return 'stable-mismatch';
    return 'ok';
};

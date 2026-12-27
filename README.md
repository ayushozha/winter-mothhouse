# Mothhouse

Turn glass mirrors to carry a lantern beam through three moonlit rooms. Bring every flower into bloom.

[Open Mothhouse](https://winterlabs.srv1165436.hstgr.cloud/mothhouse/) · [Watch the 36-second film](https://winterlabs.srv1165436.hstgr.cloud/mothhouse/watch.html) · [Read the project notes](projects/mothhouse/README.md)

[![Mothhouse film poster](projects/mothhouse/poster.jpg)](https://winterlabs.srv1165436.hstgr.cloud/mothhouse/watch.html)

Built for [Slow Cook · Three Rooms](https://slowden.com/slow-cook/). OpenAI Codex developed the project and tests at Ayush Ojha’s request. See the [full credits and limitations](projects/mothhouse/README.md) for the methods, data and tools used.

## Run locally

Use Node.js 22 or newer and Python 3.12 from the repository root. The browser build uses Node's built-in modules.

```sh
npm test
npm run build
npm start
```

Open [the local app](http://127.0.0.1:8090/mothhouse/). The server binds to loopback. The film streams from Winter Labs.

## Browser checks

In a Python virtual environment, run these commands after the build. The test starts its own server for desktop and mobile checks.

```sh
python -m pip install -r test/requirements.txt
python -m playwright install chromium
python test/flows.py mothhouse
```

To test the hosted app and film playback, run `python test/flows.py mothhouse --url https://winterlabs.srv1165436.hstgr.cloud --video`.

## Source and film

The [application source](projects/mothhouse/) matches the [deployed project snapshot](https://github.com/ayushozha/winter-labs-2026/tree/25951a9863180c0f389e3f25e3a7a95324c648fd/projects/mothhouse/) byte for byte. The per-project build and test runner are adapted for this repository.

The [Motion Studio composition](https://github.com/ayushozha/winter-labs-2026/tree/25951a9863180c0f389e3f25e3a7a95324c648fd/motion/mothhouse) includes the creative brief and render checks. [Download the MP4](https://winterlabs.srv1165436.hstgr.cloud/films/mothhouse.mp4) or read the [captions](projects/mothhouse/captions.vtt). The film’s SHA-256 digest is `c471e462734548f94f59d3f09c6715b52395f662775e2101e9214214e8939949`.

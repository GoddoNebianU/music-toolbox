import { chromium } from "playwright";
import { preview } from "vite";
import assert from "node:assert/strict";

const server = await preview({ preview: { host: "127.0.0.1", port: 0 } });
const browser = await chromium.launch();
try {
  const p = await browser.newPage({
    viewport: { width: 375, height: 760 },
    locale: "en-US",
  });
  p.setDefaultTimeout(8000);
  const errors = [];
  p.on("pageerror", (e) => {
    errors.push(e);
    console.error(e);
  });
  const go = async (path) => {
    await p.goto(server.resolvedUrls.local[0] + path);
    console.log(await p.title());
    await p.waitForSelector("h1");
    assert(
      await p.evaluate(() => document.body.scrollWidth <= innerWidth),
      path,
    );
  };
  const click = (name) => p.getByRole("button", { name, exact: true }).click();
  await go("");
  await click("简体中文");
  await p.getByText("听音练习", { exact: true }).waitFor();
  await click("English");
  await p.getByText("Pitch Echo", { exact: true }).waitFor();
  for (const [route, preset, count] of [
    ["recorder", "Major", 7],
    ["tin-whistle", "Two-octave scale", 15],
  ]) {
    await go(route);
    await click(preset);
    assert.equal(await p.locator("figure").count(), count);
    await click("Play");
    await click("Stop");
    await click("Play");
    await p.waitForTimeout(650);
    await click("Stop");
    await click("Back");
    assert.equal(await p.locator("figure").count(), count - 1);
    await click("Clear");
  }
  await go("pitch-practice");
  await click("Start");
  await click("Stop");
  await click("Start");
  await click("Click to reveal");
  await click("Got it");
  await click("Stop");
  await go("pitch-echo");
  await p.evaluate(() => {
    navigator.mediaDevices.getUserMedia = async () => {
      const a = (window.testAudio = new AudioContext());
      await a.resume();
      const osc = a.createOscillator();
      const sink = a.createMediaStreamDestination();
      const gain = a.createGain();
      gain.gain.value = 0.05;
      osc.connect(gain).connect(sink);
      osc.start();
      window.track = sink.stream.getTracks()[0];
      return sink.stream;
    };
  });
  await click("Start");
  await p.waitForFunction(() =>
    document
      .querySelector("canvas")
      .getContext("2d")
      .getImageData(465, 0, 6, 10)
      .data.some((x) => x),
  );
  await p.getByRole("slider").press("End");
  await p.waitForFunction(
    () =>
      !document
        .querySelector("canvas")
        .getContext("2d")
        .getImageData(0, 0, 840, 5)
        .data.some((x) => x),
  );
  await click("Stop");
  await p.waitForFunction(() => window.track.readyState === "ended");
  await p.evaluate(
    () =>
      (navigator.mediaDevices.getUserMedia = async () => {
        throw Error();
      }),
  );
  await click("Start");
  await p.getByRole("alert").waitFor();
  await p.getByRole("button", { name: "Start" }).waitFor();
  await go("unknown");
  assert.equal(errors.length, 0);
} finally {
  await browser.close();
  await server.close();
}

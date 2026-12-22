---
title: "Give your script a window people can use."
description: "GUI4CLI reads a Commander or yargs script and builds a form from its flags. Choose inputs, inspect the command, and run the original script with live output in a desktop window."
order: 1
---

<section class="stage" aria-label="GUI4CLI overview">
<div class="terminal">
<div class="run">
<p class="command">$ node resize.js &#92;<br>&nbsp;&nbsp;--input <span data-for="input">./photos</span> &#92;<br>&nbsp;&nbsp;--output <span data-for="output">./small</span> &#92;<br>&nbsp;&nbsp;--width <output data-for="width">800</output> &#92;<br>&nbsp;&nbsp;--quality <output data-for="quality">85</output></p>
<p class="result" aria-live="polite">Resizing (fixture, no files touched)<br>{<br>&nbsp;&nbsp;"output": "./small",<br>&nbsp;&nbsp;"width": "800",<br>&nbsp;&nbsp;"quality": "85",<br>&nbsp;&nbsp;"input": "./photos"<br>}<br>exit code 0</p>
</div>
<p class="note">Your script, unchanged. This demo prints its options and touches no files.</p>
</div>
<div class="window">
<h1>Give your script a window people can use.</h1>
<p class="lede">GUI4CLI reads a Commander or yargs script and builds a form from its flags. People fill in the fields, check the command, and run it.</p>
<a class="cta" href="/docs/install">Install GUI4CLI</a>
<form>
<h2>Resize photos</h2>
<div class="fields">
<label>From<input type="text" name="input" value="./photos" autocomplete="off" spellcheck="false"></label>
<label>To<input type="text" name="output" value="./small" autocomplete="off" spellcheck="false"></label>
<label>Width <span data-for="width">800</span><input type="range" name="width" min="200" max="2000" step="100" value="800"></label>
<label>Quality <span data-for="quality">85</span><input type="range" name="quality" min="10" max="100" step="5" value="85"></label>
</div>
<button type="submit">Run</button>
</form>
</div>
</section>

<figure class="worked-example" id="form-example" tabindex="-1">
<figcaption>Your CLI becomes this desktop form</figcaption>
<p class="example-context">Someone using your script can fill in labeled fields instead of remembering its flags. Here is the actual window GUI4CLI generates for the repository’s resize demo.</p>
<section class="example-step example-cli" aria-labelledby="example-step-1">
<div><h2 id="example-step-1"><span>The CLI you already have</span> A script with options to remember</h2><p>This Commander script accepts an input folder, an output folder, a width, and a quality setting.</p></div>
<pre><code>node fixtures/resize.js \
  --input ./photos \
  --output ./small \
  --width 800 \
  --quality 85</code></pre>
</section>
<section class="example-step example-window" aria-labelledby="example-step-2">
<h2 id="example-step-2"><span>The GUI it generates</span> Fill in the fields, then review the command</h2>
<a class="window-image" href="/screenshots/gui4cli-resize.png" aria-label="Open the full-size GUI4CLI desktop screenshot"><img src="/screenshots/gui4cli-resize.png" width="2475" height="1350" alt="Actual GUI4CLI Resize window: Input ./photos, Output ./small, Width 800, Quality 85, and a Verbose checkbox on the left; the matching Node command, Run and Cancel buttons, and an empty Output pane on the right. Status: Ready — review the command, then Run." loading="lazy" decoding="async"></a>
<p class="screenshot-caption">Actual Windows desktop window, ready to run, with sample values prefilled. <a href="/screenshots/gui4cli-resize.png">Open full-size screenshot</a>.</p>
</section>
<section class="example-step example-output" aria-labelledby="example-step-3">
<div><h2 id="example-step-3"><span>What Run gives you</span> The same script, with its output beside the form</h2><p>Run sends these values to the original script. Its output streams into the window, followed by an exit code and elapsed time.</p><p class="example-payoff">You can change an option and run again without rebuilding the command.</p><p class="fixture-note">Verified demo output, exit code 0. This fixture prints its options; it does not resize or write images.</p></div>
<pre><code>Resizing (fixture, no files touched)
{
  "output": "./small",
  "width": "800",
  "quality": "85",
  "input": "./photos"
}</code></pre>
</section>
<p class="example-links"><a href="#quick-start">Open this demo in GUI4CLI</a></p>
</figure>

The script and its dependencies stay on this computer. First launch downloads the NW.js runtime, about 200 MB.

## What you get

Point it at a script. It finds Commander or yargs options (JSDoc and `--help` if those are missing), draws a form, and shows the command it will run.

Run starts the original file. Stdout and stderr stream in the window. You get an exit code and how long it took. Cancel stops the child process.

The next open prefills the last values you used.

`--json` prints the form and exits. No window. Use that in CI.

`--build` writes a **windowd** folder that wraps the script where it already lives. It does not copy the file, rewrite it, or emit a `.exe`. The generated folder keeps absolute paths to the original script and to this machine's Node, so it works only on this computer. It is not a standalone app you can send to someone.

## Quick start

```bash
npx gui4cli my-script.js
```

From this repo:

```bash
pnpm exec tsx src/cli.ts fixtures/resize.js
```

The first windowd launch downloads the NW.js runtime (~200 MB). After that, a typical Commander or yargs script opens as a form.

Flags live in the [docs](/docs).

## Limits

File and directory fields are text paths. There is no native picker yet.

`--help` fallback may run the script, and that run can have side effects. If detection still finds no fields, add `gui4cli.config.js` next to the script. Config does not skip the `--help` attempt.

<div class="cta-row">
  <a class="cta cta-primary" href="/docs/install">Get started</a>
</div>

Built by [Catalyst Forge LLC](https://catalystforge.com/tools/).

<script src="/form.js" defer></script>

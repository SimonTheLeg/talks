---
theme: default
title: Slide Examples
author: Simon Bein
colorSchema: light
aspectRatio: 16/9
canvasWidth: 980
fonts:
  provider: none
  sans: Roboto
  mono: Roboto Mono
transition: none
layout: cover
---

# Talk Title Goes Here
## Subtitle Goes Here

Simon Bein

---
layout: about
---

# Simon Bein

Senior Software Engineer @ Kubermatic

kcp maintainer | Cloud Native Frankfurt Co-Organizer

- [github.com/SimonTheLeg](https://github.com/SimonTheLeg)
- [linkedin.com/in/simon-bein](https://linkedin.com/in/simon-bein)
- [twitch.tv/simonbuilds](https://twitch.tv/simonbuilds)

Talk to me about Cocktails, Bicycles, and Mechanical Keyboards

---
layout: funding
title: Funding
---

---
layout: statement
---

# A Single Statement or Question?

---

# Content Slide Title

- First bullet point
- Second bullet point with `inline code` and a [link](https://kcp.io)
- Third bullet point

<p class="takeaway">tl;dr the one line to remember</p>

---

# Content Slide With Subtitle
## A one-line lead that sits directly under the title

1. First numbered step
2. Second numbered step
3. Third numbered step

<FinePrint>fine print: a small note at the bottom of the slide</FinePrint>

---
layout: section
---

# Section Divider

---

# Code Slide
## Subtitle describing the snippet

```go
import (
	genericapiserver "k8s.io/apiserver/pkg/server"
)

c.GenericConfig.BuildHandlerChainFunc = func(apiHandler http.Handler, cfg *genericapiserver.Config) http.Handler {
	apiHandler = openapiv3.WithOpenAPIv3(apiHandler, c.openAPIv3ServiceCache)
	return genericapiserver.DefaultBuildHandlerChainFromAuthzToCompletion(apiHandler, cfg)
}
```

<FinePrint>pkg/server/config.go</FinePrint>

---
layout: two-cols
cols: 7fr 6fr
---

# Two Columns

- Text on the left
- Code, image or diagram on the right

::right::

```go
return Params{
	WorkspaceCount:    10000,
	WorkspaceDepth:    5,
	WorkspaceTreeType: "symmetric",
	CreateWorkspaceQPS: 8.0,
	CRUDConfigMapQPS:  150,
}
```

---
valign: top
---

# Top-Aligned Content

- Content is centred on the slide by default
- `valign: top` puts it directly under the title instead

---
clickAnimation: fade-in right
---

# Diagram Slide
## Built from flex rows, revealed click by click

<div class="flex items-center gap-5 text-base">
  <!-- Steps 1 + 2: a two-column grid keeps each user level with their kubeconfig -->
  <div class="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-12">
    <div v-click="1" class="actor text-blue"><carbon-user /> Member of team-a</div>
    <div v-click="2" class="flex items-center gap-3">
      <carbon-document class="text-4xl text-blue" />
      <div>kubeconfig<br><span class="font-mono text-xs">mykcp:6443/root/<b class="text-blue">team-a</b></span></div>
    </div>
    <div v-click="1" class="actor text-green"><carbon-user /> Member of team-b</div>
    <div v-click="2" class="flex items-center gap-3">
      <carbon-document class="text-4xl text-green" />
      <div>kubeconfig<br><span class="font-mono text-xs">mykcp:6443/root/<b class="text-green">team-b</b></span></div>
    </div>
  </div>
  <!-- Step 3 -->
  <FlowArrow v-click="3" type="converge" color="var(--blue)" bottom-color="var(--green)" />
  <div v-click="3" class="node relative">
    <!-- sits on top of the box: anchored to it, so it follows wherever the box ends up -->
    <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 text-3xl text-$deck-navy"><carbon-magic-wand-filled /></div>
    <logo-kcp /> kcp
  </div>
  <!-- Step 4 -->
  <FlowArrow v-click="4" type="both" />
  <div v-click="4" class="border border-blue">
    <div class="bg-#eee px-5 py-2 text-center text-2xl"><logo-etcd /> etcd</div>
    <div class="px-3 py-2 leading-snug">
      <div><b class="text-blue">/team-a/</b>namespaces</div>
      <div><b class="text-blue">/team-a/</b>configmaps</div>
      <div class="mt-3"><b class="text-green">/team-b/</b>namespaces</div>
      <div><b class="text-green">/team-b/</b>configmaps</div>
    </div>
  </div>
</div>

<FinePrint>arrows stretch on their own: see components/FlowArrow.vue</FinePrint>

---

# Colour Palette
## Use as `text-blue`, `bg-mist`, `border-pink` or `var(--orange)`

<div class="grid grid-cols-4 gap-x-5 gap-y-4">
  <div><div class="h-16 rounded bg-blue"></div><div class="mt-1 font-mono text-xs"><b>blue</b> #4f60ac</div></div>
  <div><div class="h-16 rounded bg-green"></div><div class="mt-1 font-mono text-xs"><b>green</b> #83c775</div></div>
  <div><div class="h-16 rounded bg-cyan"></div><div class="mt-1 font-mono text-xs"><b>cyan</b> #53c9eb</div></div>
  <div><div class="h-16 rounded bg-violet"></div><div class="mt-1 font-mono text-xs"><b>violet</b> #9b7be9</div></div>
  <div><div class="h-16 rounded bg-pink"></div><div class="mt-1 font-mono text-xs"><b>pink</b> #ce5686</div></div>
  <div><div class="h-16 rounded bg-orange"></div><div class="mt-1 font-mono text-xs"><b>orange</b> #e2781f</div></div>
  <div><div class="h-16 rounded bg-slate"></div><div class="mt-1 font-mono text-xs"><b>slate</b> #5b6678</div></div>
  <div><div class="h-16 rounded bg-mist"></div><div class="mt-1 font-mono text-xs"><b>mist</b> #e8ecf1</div></div>
</div>

<div class="mt-6 flex items-center gap-5 text-4xl">
  <carbon-user class="text-blue" />
  <carbon-user class="text-green" />
  <carbon-user class="text-cyan" />
  <carbon-user class="text-violet" />
  <carbon-user class="text-pink" />
  <carbon-user class="text-orange" />
  <carbon-user class="text-slate" />
  <span class="bg-mist border border-slate px-5 py-3 text-base">a <b>mist</b> box with a <b>slate</b> border</span>
  <span class="bg-blue/20 px-5 py-3 text-base"><b>bg-blue/20</b></span>
</div>

<FinePrint>blue, green and cyan are the kcp logo colours; green and cyan are too light for small text</FinePrint>

---
layout: statement
class: shout
---

# BACKUP

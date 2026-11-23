---
theme: default
title: Talk Title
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

# What's Up And Coming In kcp

## Made interesting for Crossplane Users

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
clickAnimation: fade-in right
valign: center
---

# kcp In A Nutshell

<div class="flex items-center gap-5 text-base">
  <!-- Steps 1 + 2: a two-column grid keeps each user level with their kubeconfig -->
  <div class="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-12">
    <div v-click="1" class="actor text-$deck-blue"><carbon-user /> Member of team-a</div>
    <div v-click="2" class="flex items-center gap-3">
      <carbon-document class="text-4xl" />
      <div>kubeconfig<br><span class="font-mono text-xs">mykcp:6443/root/<b class="text-$deck-blue">team-a</b></span></div>
    </div>
    <div v-click="1" class="actor text-green-800"><carbon-user /> Member of team-b</div>
    <div v-click="2" class="flex items-center gap-3">
      <carbon-document class="text-4xl" />
      <div>kubeconfig<br><span class="font-mono text-xs">mykcp:6443/root/<b class="text-green-800">team-b</b></span></div>
    </div>
  </div>
  <!-- Step 3 -->
  <FlowArrow v-click="3" type="merge" color="var(--deck-blue)" bottom-color="#166534" />
  <div v-click="3" class="node relative">
    <!-- sits on top of the box: anchored to it, so it follows wherever the box ends up -->
    <div class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 text-3xl text-$deck-navy"><carbon-magic-wand-filled /></div>
    <logo-kcp /> kcp
  </div>
  <!-- Step 4 -->
  <FlowArrow v-click="4" type="both" />
  <div v-click="4" class="border border-$deck-blue">
    <div class="bg-#eee px-5 py-2 text-center text-2xl"><logo-etcd /> etcd</div>
    <div class="px-3 py-2 leading-snug">
      <div><b class="text-$deck-blue">/team-a/</b>namespaces</div>
      <div><b class="text-$deck-blue">/team-a/</b>configmaps</div>
      <div class="mt-3"><b class="text-green-800">/team-b/</b>namespaces</div>
      <div><b class="text-green-800">/team-b/</b>configmaps</div>
    </div>
  </div>
</div>

<FinePrint>fine print: a small note at the bottom of the slide</FinePrint>

---
layout: statement
class: shout
---

# BACKUP

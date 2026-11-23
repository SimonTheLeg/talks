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
layout: statement
class: shout
---

# BACKUP

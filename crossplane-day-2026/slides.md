---
theme: default
title: What's Up And Coming In kcp (for Crossplane)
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

## Made interesting for Crossplane 🤗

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
layout: section
---

# Who Already Knows What kcp Is?

---
layout: section
---

# kcp In a Nutshell

---

# Context: The Decentralized Marketplace Model

<!--
  Why do we want this:
  * providers know best how to operate their service
  * clear tenant model
  * scales very well
-->

## Based on upcoming CNCF Platform Capability Factors Whitepaper

<!--
  The same arrangement as the next slide, one level up: no clusters, no operators.
  The three boxes have the size of the cluster boxes on the next slide, so that
  everything stays in place when stepping from this slide to the next.
-->
<div class="flex items-center gap-5 text-base">
  <!-- The members: spread over the full height so they line up with the arrow's two ends -->
  <div class="flex flex-col justify-around self-stretch">
    <div class="actor text-blue"><carbon-user /> Member of team-a</div>
    <div class="actor text-green"><carbon-user /> Member of team-b</div>
  </div>
  <!-- The negative margins bring the arrows right up to the boxes. -->
  <FlowArrow type="merge" color="var(--blue)" bottom-color="var(--green)" class="-mr-4">single pane<br>of glass</FlowArrow>
  <div class="node flex items-center justify-center w-[203px] h-[138px]">marketplace</div>
  <!-- A "converge" arrow mirrored: from each provider to the marketplace.
       flex-[0.87] makes it a little shorter than the arrow on the left, which
       puts the marketplace where the platform owner cluster is on the next slide. -->
  <div class="flex flex-[0.87] self-stretch -scale-x-100 -mx-4"><FlowArrow type="converge" /></div>
  <!-- The providers. On click a Kubernetes logo appears in the top left corner
       of each, where the cluster label starts on the next slide. -->
  <div class="flex flex-col gap-6">
    <div class="node relative flex items-center justify-center w-64 h-[98px]">
      <carbon-logo-kubernetes v-click="1" class="absolute left-4 top-2 text-xl text-#326ce5" />
      database provider
    </div>
    <div class="node relative flex items-center justify-center w-64 h-[98px]">
      <carbon-logo-kubernetes v-click="1" class="absolute left-4 top-2 text-xl text-#326ce5" />
      certificate provider
    </div>
  </div>
</div>

---
clickAnimation: fade-in right
---

<!--
  
-->

# kcp Is A Kubernetes API-Server With Multi-Tenancy Built-In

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
    <logo-kcp /> kcp <logo-k8s-api />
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

---

# kcp's Role In A Decentralized Platform

<div class="flex items-center gap-5 text-base">
  <!-- The members: spread over the full height so they line up with the arrow's two ends -->
  <div class="flex flex-col justify-around self-stretch">
    <div class="actor text-blue"><carbon-user /> Member of team-a</div>
    <div class="actor text-green"><carbon-user /> Member of team-b</div>
  </div>
  <!-- The negative margins let the arrows reach across a cluster box's border
       and padding, up to the box inside it. -->
  <FlowArrow type="merge" color="var(--blue)" bottom-color="var(--green)" class="min-w-40 -mr-[33px]">single pane<br>of glass</FlowArrow>
  <!-- The platform owner cluster. The three grid rows (label, kcp, empty) keep
       kcp in the middle of the box, level with the arrow tips. -->
  <div class="grid grid-rows-[1fr_auto_1fr] gap-y-2 border border-slate px-4 py-2">
    <div class="flex items-center gap-1.5 text-sm"><carbon-logo-kubernetes class="text-xl text-#326ce5" /> platform owner cluster</div>
    <div class="node"><logo-kcp /> kcp</div>
  </div>
  <!-- A "converge" arrow mirrored: from each operator box to kcp.
       top-at / bottom-at put its two starts level with the operator boxes. -->
  <div class="flex flex-1 self-stretch -scale-x-100 -ml-[33px] -mr-[37px]"><FlowArrow type="converge" :top-at="30" :bottom-at="85" /></div>
  <!-- The provider clusters: the operator box takes the left half -->
  <div class="flex flex-col gap-6">
    <div class="w-64 border border-slate px-4 py-2">
      <div class="flex items-center gap-1.5 text-sm"><carbon-logo-kubernetes class="text-xl text-#326ce5" /> database provider cluster</div>
      <div class="node node-sm mt-2 w-1/2">database operator</div>
    </div>
    <div class="w-64 border border-slate px-4 py-2">
      <div class="flex items-center gap-1.5 text-sm"><carbon-logo-kubernetes class="text-xl text-#326ce5" /> certificate provider cluster</div>
      <div class="node node-sm mt-2 w-1/2">certificate operator</div>
    </div>
  </div>
</div>

---

# There Are Mechanism To Purposefully Break Tenancy

## For Example a controller can access the resources it owns across tenants

<div class="flex items-center text-base">
  <!-- kcp. Its label sits in the top left corner without taking up room, and
       the box has the same padding above and below: that keeps the content in
       the middle of the box, level with the arrow coming in from the right. -->
  <div class="relative flex border border-slate pl-5 py-9">
    <div class="absolute left-4 top-2 text-2xl"><logo-kcp /> kcp</div>
    <!-- The consumers: label at the top, the database-api box below it in the
         left half. Two rows of equal height keep the two consumer boxes
         evenly spread. -->
    <div class="grid grid-rows-2">
      <div class="flex items-center py-3">
        <div class="w-100 border border-blue bg-white px-4 py-2">
          <div class="text-blue">tenant consumer-a</div>
          <div class="node node-accent mt-2 w-1/2">database-api<br>object</div>
        </div>
      </div>
      <div class="flex items-center py-3">
        <div class="w-100 border border-green bg-white px-4 py-2">
          <div class="text-green">tenant consumer-b</div>
          <div class="node node-accent mt-2 w-1/2">database-api<br>object</div>
        </div>
      </div>
    </div>
    <!-- A "diverge" arrow mirrored: from where the provider's arrow arrives to
         each database-api box. The negative margin lets the arrows reach into
         the consumer boxes, across the empty right half; top-at / bottom-at put
         them level with the database-api boxes. With bend the split is done
         before the arrows enter the consumer boxes. -->
    <div class="flex flex-none w-[311px] -scale-x-100 -ml-[196px]"><FlowArrow type="diverge" :top-at="30.1" :bottom-at="80.1" :bend="33" color="var(--orange)" /></div>
  </div>
  <!-- From the provider to kcp (mirrored, so the tip is on the left) -->
  <div class="flex flex-1 self-stretch -scale-x-100"><FlowArrow color="var(--orange)" /></div>
  <div class="node node-accent flex items-center gap-3"><carbon-logo-kubernetes class="flex-none text-4xl text-#326ce5" /><div>database provider <br> controller</div></div>
</div>

---

# How Does Crossplane Fit Into The Picture?

<div class="flex items-center gap-5 text-base">
  <!-- The members: spread over the full height so they line up with the arrow's two ends -->
  <div class="flex flex-col justify-around self-stretch">
    <div class="actor text-blue"><carbon-user /> Member of team-a</div>
    <div class="actor text-green"><carbon-user /> Member of team-b</div>
  </div>
  <!-- The negative margins let the arrows reach across a cluster box's border
       and padding, up to the box inside it. -->
  <FlowArrow type="merge" color="var(--blue)" bottom-color="var(--green)" class="min-w-40 -mr-[33px]">single pane<br>of glass</FlowArrow>
  <!-- The platform owner cluster. The three grid rows (label, kcp, empty) keep
       kcp in the middle of the box, level with the arrow tips. -->
  <div class="grid grid-rows-[1fr_auto_1fr] gap-y-2 border border-slate px-4 py-2">
    <div class="flex items-center gap-1.5 text-sm"><carbon-logo-kubernetes class="text-xl text-#326ce5" /> platform owner cluster</div>
    <div class="node"><logo-kcp /> kcp</div>
  </div>
  <!-- A "converge" arrow mirrored: from each operator box to kcp.
       top-at / bottom-at put its two starts level with the operator boxes. -->
  <div class="flex flex-1 self-stretch -scale-x-100 -ml-[33px] -mr-[37px]"><FlowArrow type="converge" :top-at="30" :bottom-at="85" /></div>
  <!-- The provider clusters: the operator box takes the left half -->
  <div class="flex flex-col gap-6">
    <div class="w-64 border border-slate px-4 py-2">
      <div class="flex items-center gap-1.5 text-sm"><carbon-logo-kubernetes class="text-xl text-#326ce5" /> database provider cluster</div>
      <div class="node node-sm border-crossplane mt-2 w-1/2"><logo-crossplane class="w-[0.6em]" /> crossplane provider-sql</div>
    </div>
    <div class="w-64 border border-slate px-4 py-2">
      <div class="flex items-center gap-1.5 text-sm"><carbon-logo-kubernetes class="text-xl text-#326ce5" /> certificate provider cluster</div>
      <div class="node node-sm mt-2 w-1/2">certificate operator</div>
    </div>
  </div>
</div>

---
layout: section
---

# Time For A Little Demo

<!-- 

Speaker Notes:
*  You can use any Kubernetes compatible tools and
controllers to interact with kcp
* Each tenant has their own connection details (kubeconfig) and behaves like a distinct api-server 
* Tenants take milliseconds to provision and around 3 MB of RAM each

-->

---
layout: section
---

# kcp: The Year in Review

---

# For The Numberphiles

## Sept. 2025-2026 compared to Sept. 2024-2025

- **21** releases (vs 9)
- **489** merged PRs (+83%)
- **34** authors (23 first-time)
- **171** e2e tests (2.1×)

**Thank you to all 34 authors ❤️**

![The 34 authors](./assets/whats-new/contributors.png)

---

# We Established a Security Process

And it is not just for show:

- 12 Security Advisories published
- Several Issues have been reported by community members ❤️

<p class="takeaway">
That being said: If you have not already, please update to v0.33.2, <br> v0.32.5, or v0.31.6!
</p>

---

# Memory per empty workspace down 68%

Using cluster-aware Garbagecollection, fixes to ResourceQuotaController, and metrics cardinality: Memory of an empty workspace goes from **~9.8 -> 3.1 MiB** (starting v0.32.2)

![shard memory, v0.31.0 compared with v0.32.1-prerelease](./assets/whats-new/resource-quotas.png)

<FinePrint> We also fixed the bug where deletion of an empty workspace took forever :)</FinePrint>

--- #

# Fresh Out Of The Oven: Kubernetes 1.37 features

- Large LIST and GET requests can now be use data streaming making them [more resource efficient](https://github.com/etcd-io/etcd/pull/21701) (requires etcd >= 3.7)

- Admission webhooks can no longer intercept (and interrupt) TokenReviews and SubjectAccessReviews

---

# Also shipped this year

- Virtual & Cached Resources (alpha)
- Per-workspace authentication
- Cross-shard service accounts
- Logical cluster migration (alpha)
- Staging repos/Monorepo
- kcp-operator

---
layout: section
---

# kcp What’s Next

---
clicks: 1
---

# Roadmap: Migration (Beta)

<!-- Two columns, one per shard. The grid rows (shards, arrows, etcds) keep the
     boxes in a row the same height, although only the left one has something
     in it. The LogicalCluster and its data in etcd keep travelling to the
     other side and back, together: see the style block below. They start on
     the first click: `clicks: 1` above gives the slide that one click, and
     the two boxes only get the `migrating` class once it has happened. -->
<div class="grid grid-cols-[18rem_18rem] justify-center gap-x-16 text-base">
  <div class="node">
    <logo-kcp /> shard a
    <div class="node node-accent mt-3" :class="{ migrating: $clicks >= 1 }">LogicalCluster</div>
  </div>
  <div class="node"><logo-kcp /> shard b</div>
  <FlowArrow vertical type="both" class="h-12" />
  <FlowArrow vertical type="both" class="h-12" />
  <div class="border border-blue">
    <div class="bg-#eee px-5 py-2 text-center text-2xl"><logo-etcd /> etcd a</div>
    <!-- The LogicalCluster's data: one box split into four. Each part overlaps
         the one before it by its border, so the lines between them stay thin. -->
    <div class="p-4">
      <div class="flex" :class="{ migrating: $clicks >= 1 }">
        <div class="node node-sm node-accent flex-auto">cm</div>
        <div class="node node-sm node-accent flex-auto -ml-px">secrets</div>
        <div class="node node-sm node-accent flex-auto -ml-px">apis</div>
        <div class="node node-sm node-accent flex-auto -ml-px">...</div>
      </div>
    </div>
  </div>
  <div class="border border-blue">
    <div class="bg-#eee px-5 py-2 text-center text-2xl"><logo-etcd /> etcd b</div>
  </div>
</div>

<FinePrint>kcp-dev/kcp #4191 · #4465 · #4548 · #4410 · #4412</FinePrint>

<style>
/* The LogicalCluster rests in shard a, moves over to shard b, rests there and
   moves back: five round trips, starting on the first click. Its data does the same from
   etcd a to etcd b, at the same moment. 22rem is the distance from one side to
   the other: a column (18rem) plus the gap between the two (4rem). */
.migrating {
  animation: migrate 6s ease-in-out 4;
}

@keyframes migrate {
  0%, 20% { transform: translateX(0); }
  50%, 70% { transform: translateX(22rem); }
  100% { transform: translateX(0); }
}
</style>

<!--
Landed: LogicalClusterMigration moves a logical cluster to another shard (alpha)

Hardened since: cancel a running migration, checksum the copy before the origin is cleaned up

Next: online migration that only blocks access for the cutover, and keeps wildcard watches open

Then: use it to rebalance logical clusters across shards
-->

---

# Roadmap: De-root’ing

## Self-contained workspaces

- **Goal:** the root shard stops being a single point of failure
- **Landed:** shards register in an admin workspace instead of the root workspace
- **Landed:** other shards start and restart while the root shard is down
- **Next:** resolve APIExport identities entirely without the root shard

<FinePrint>kcp-dev/kcp #4336 (epic) · #4374 · #4496 · #4347</FinePrint>

---

# Roadmap: Distributed Cache

## Replication, regional reads

- **Today:** one cache server for all shards: a single point of failure and a scaling ceiling
- **Landed:** external store for the cache server, HA setup in kcp-operator
- **In progress:** several cache servers that replicate to each other
- **Next:** per-region caches and cache hierarchies

<FinePrint>kcp-dev/kcp #3821 (epic) · #4353 (work in progress) · #4055</FinePrint>

---

# Roadmap: Capacity-aware placement

- **Today:** a new workspace lands on a random shard
- **Landed:** shards can be cordoned, and full shards are skipped
- **Next:** the scheduler knows how many logical clusters each shard holds, so fresh shards fill up first
- **Next:** shard heartbeats: an offline shard turns `NotReady` and gets no new workspaces

<!--
<FinePrint>kcp-dev/kcp #4371 · #4378 · #4256 · #4336 · platform-mesh/backlog #333</FinePrint>
-->

---

# Roadmap: Capacity Control

## Soft and hard shard limits

<div class="grid grid-cols-[3fr_2fr] gap-10 items-center">
<div>

- **Why:** a shard with too many workspaces becomes unusable, and recovery means deleting from etcd by hand
- **Landed:** soft and hard workspace limits per shard
- **Effect:** once every shard is at its hard limit, new workspaces stay `Unschedulable`

</div>
<div>

```yaml
kind: Shard
spec:
  resourceLimits:
    soft:
      workspaces: "10"
    hard:
      workspaces: "20"
status:
  used:
    workspaces: "20"
```

</div>
</div>

<FinePrint>kcp-dev/kcp #3472 · #4378</FinePrint>

---

# Conceptual Phase

<div class="grid grid-cols-2 gap-10">
<div>

### Priority and fairness

- **Today:** no per-workspace limits, so one tenant can saturate a shard
- **Measured:** a 12k writes/s burst pushed LIST p99 for others to 3 s
- **Idea:** API Priority and Fairness per logical cluster

</div>
<div>

### Service bundling

- **Today:** every provider’s API is bound on its own
- **Need:** services that depend on services of other providers
- **Idea:** offer them as one bundle

</div>
</div>

<FinePrint>kcp-dev/kcp #4397</FinePrint>

---
layout: section
---

# Moonshot: <br> ~100 KiB per workspace [#4402](https://github.com/kcp-dev/kcp/issues/4402)


---
layout: two-cols
cols: 9fr 4fr
---

# Wrapping Up

We are really getting traction with the project.

Get In Touch via #kcp-users Slack or visit our Community Meeting every other Thursday.

I am still here until the end of the coffee break for chatting.

<p class="font-bold text-$deck-navy">kcp is a community project! We welcome everyone to build the project’s future together.</p>

::right::

<!-- The QR code leads to https://kcp.io -->
<img src="./assets/qr-kcp-io.svg" alt="QR code for https://kcp.io" class="w-full" />

<div class="mt-3 font-mono font-400 leading-relaxed">
  <a href="https://kcp.io" class="text-xl">https://kcp.io</a>
  <div class="mt-3 text-sm">
    <a href="https://github.com/SimonTheLeg">github.com/SimonTheLeg</a><br>
    <a href="https://linkedin.com/in/simon-bein">linkedin.com/in/simon-bein</a>
  </div>
</div>

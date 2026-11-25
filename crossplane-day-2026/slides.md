---
theme: default
title: What's Up And Coming In kcp (For Crossplane)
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

## Made interesting for Crossplane<logo-crossplane />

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

# kcp In A Nutshell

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
  <div class="node flex items-center justify-center w-[183px] h-[131.8px]">marketplace</div>
  <!-- A "converge" arrow mirrored: from each provider to the marketplace.
       flex-[0.876] makes it a little shorter than the arrow on the left, which
       puts the marketplace where the platform owner cluster is on the next slide. -->
  <div class="flex flex-[0.876] self-stretch -scale-x-100 -mx-4"><FlowArrow type="converge" /></div>
  <!-- The providers. On click the Kubernetes logo appears on the corner of
       each, where it also sits on the next slide. -->
  <div class="flex flex-col gap-6">
    <ClusterBox :logo-at="1" class="flex items-center justify-center w-64 h-[95.6px] text-2xl">database provider</ClusterBox>
    <ClusterBox :logo-at="1" class="flex items-center justify-center w-64 h-[95.6px] text-2xl">certificate provider</ClusterBox>
  </div>
</div>

---
clickAnimation: fade-in right
---

<!--
  
-->

# kcp Is A Standalone Kubernetes API-Server With Multi-Tenancy Built-In

<div class="flex items-center gap-5 text-base">
  <!-- Order of appearance: kcp is there from the start, then
         click 1  etcd (the box only) and its arrow
         click 2  the two users
         click 3  their kubeconfigs and the arrows to kcp
         click 4  the magic wand and what is stored in etcd -->
  <!-- A two-column grid keeps each user level with their kubeconfig -->
  <div class="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-12">
    <div v-click="2" class="actor text-blue"><carbon-user /> Member of team-a</div>
    <div v-click="3" class="flex items-center gap-3">
      <carbon-document class="text-4xl text-blue" />
      <div>kubeconfig<br><span class="font-mono text-xs">mykcp:6443/root/<b class="text-blue">team-a</b></span></div>
    </div>
    <div v-click="2" class="actor text-green"><carbon-user /> Member of team-b</div>
    <div v-click="3" class="flex items-center gap-3">
      <carbon-document class="text-4xl text-green" />
      <div>kubeconfig<br><span class="font-mono text-xs">mykcp:6443/root/<b class="text-green">team-b</b></span></div>
    </div>
  </div>
  <FlowArrow v-click="3" type="converge" color="var(--blue)" bottom-color="var(--green)" />
  <div class="node relative">
    <!-- sits on top of the box: anchored to it, so it follows wherever the box ends up -->
    <div v-click="4" class="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 text-3xl text-$deck-navy"><carbon-magic-wand-filled /></div>
    <logo-kcp /> kcp <logo-k8s-api />
  </div>
  <FlowArrow v-click="1" type="both" />
  <div v-click="1" class="border border-$deck-text">
    <div class="bg-#eee px-5 py-2 text-center text-2xl"><logo-etcd /> etcd</div>
    <!-- The box has its full size from click 1 on; only the text waits -->
    <div v-click="4" class="px-3 py-2 leading-snug">
      <div><b class="text-blue">/team-a/</b>namespaces</div>
      <div><b class="text-blue">/team-a/</b>configmaps</div>
      <div class="mt-3"><b class="text-green">/team-b/</b>namespaces</div>
      <div><b class="text-green">/team-b/</b>configmaps</div>
    </div>
  </div>
</div>

---

# kcp's Role In The Decentralized Marketplace Model

<div class="flex items-center gap-5 text-base">
  <!-- The members: spread over the full height so they line up with the arrow's two ends -->
  <div class="flex flex-col justify-around self-stretch">
    <div class="actor text-blue"><carbon-user /> Member of team-a</div>
    <div class="actor text-green"><carbon-user /> Member of team-b</div>
  </div>
  <!-- The negative margins let the arrows reach across a cluster box's border
       and padding, up to the box inside it. -->
  <FlowArrow type="merge" color="var(--blue)" bottom-color="var(--green)" class="min-w-40 -mr-[34px]">single pane<br>of glass</FlowArrow>
  <!-- The platform owner cluster. The three grid rows (label, kcp, empty) keep
       kcp in the middle of the box, level with the arrow tips. -->
  <ClusterBox label="platform owner cluster" class="grid grid-rows-[1fr_auto_1fr] gap-y-2">
    <div class="node"><logo-kcp /> kcp</div>
  </ClusterBox>
  <!-- A "converge" arrow mirrored: from each operator box to kcp.
       top-at / bottom-at put its two starts level with the operator boxes. -->
  <div class="flex flex-1 self-stretch -scale-x-100 -ml-[34px] -mr-[38px]"><FlowArrow type="converge" :top-at="28.7" :bottom-at="84.3" /></div>
  <!-- The provider clusters: the operator box takes the left half -->
  <div class="flex flex-col gap-6">
    <ClusterBox label="database provider cluster" class="w-64">
      <div class="node node-sm mt-2 w-1/2">database operator</div>
    </ClusterBox>
    <ClusterBox label="certificate provider cluster" class="w-64">
      <div class="node node-sm mt-2 w-1/2">certificate operator</div>
    </ClusterBox>
  </div>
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
  <FlowArrow type="merge" color="var(--blue)" bottom-color="var(--green)" class="min-w-40 -mr-[34px]">single pane<br>of glass</FlowArrow>
  <!-- The platform owner cluster. The three grid rows (label, kcp, empty) keep
       kcp in the middle of the box, level with the arrow tips. -->
  <ClusterBox label="platform owner cluster" class="grid grid-rows-[1fr_auto_1fr] gap-y-2">
    <div class="node"><logo-kcp /> kcp</div>
  </ClusterBox>
  <!-- A "converge" arrow mirrored: from each operator box to kcp.
       top-at / bottom-at put its two starts level with the operator boxes. -->
  <div class="flex flex-1 self-stretch -scale-x-100 -ml-[34px] -mr-[38px]"><FlowArrow type="converge" :top-at="28.7" :bottom-at="84.3" /></div>
  <!-- The provider clusters: the operator box takes the left half -->
  <div class="flex flex-col gap-6">
    <ClusterBox label="database provider cluster" class="w-64">
      <!-- Two boxes in the same spot: the database operator from the previous
           slide is there first, and on click the Crossplane box takes its place.
           !py-1 makes up for the Crossplane box's thicker border, so that both
           boxes are the same height and this slide matches the previous one. -->
      <div class="grid mt-2 w-1/2">
        <div v-click.hide="1" class="node node-sm col-start-1 row-start-1 self-center">database operator</div>
        <div v-click="1" class="node node-sm border-crossplane !py-1 col-start-1 row-start-1"><logo-crossplane class="w-[0.6em]" /> crossplane provider-sql</div>
      </div>
    </ClusterBox>
    <ClusterBox label="certificate provider cluster" class="w-64">
      <div class="node node-sm mt-2 w-1/2">certificate operator</div>
    </ClusterBox>
  </div>
</div>

---

# There Are Mechanisms To Purposefully Break Tenancy

## For example, a controller can access the resources it owns across tenants

<!-- The two boxes sit together in the middle of the slide; the arrow between
     them has a fixed length (w-40). -->
<div class="flex items-center justify-center text-base">
  <!-- kcp. Its label sits in the top left corner without taking up room, and
       the box has the same padding above and below: that keeps the content in
       the middle of the box, level with the arrow coming in from the right. -->
  <div class="relative flex border border-slate pl-5 py-9">
    <div class="absolute left-4 top-2 text-2xl"><logo-kcp /> kcp</div>
    <!-- The consumers: label at the top, the database object below it on the
         left, as wide as its text. Two rows of equal height keep the two
         consumer boxes evenly spread. -->
    <div class="grid grid-rows-2">
      <div class="flex items-center py-2">
        <div class="w-80 border border-blue bg-white px-4 py-2">
          <div class="text-blue">tenant consumer-a</div>
          <div class="node node-md node-accent mt-2 w-fit">mysql.sql.crossplane.io<br><i>Database</i></div>
        </div>
      </div>
      <div class="flex items-center py-2">
        <div class="w-80 border border-green bg-white px-4 py-2">
          <div class="text-green">tenant consumer-b</div>
          <div class="node node-md node-accent mt-2 w-fit">mysql.sql.crossplane.io<br><i>Database</i></div>
        </div>
      </div>
    </div>
    <!-- A "diverge" arrow mirrored: from where the provider's arrow arrives to
         each database object. The negative margin lets the arrows reach into
         the consumer boxes, across the empty space on the right; top-at /
         bottom-at put them level with the database objects. With bend the
         split is done before the arrows enter the consumer boxes. -->
    <div class="flex flex-none w-[200px] -scale-x-100 -ml-[85px]"><FlowArrow type="diverge" :top-at="31.3" :bottom-at="81.3" :bend="52" color="var(--orange)" /></div>
  </div>
  <!-- From the provider to kcp (mirrored, so the tip is on the left) -->
  <div class="flex flex-none w-40 self-stretch -scale-x-100"><FlowArrow color="var(--orange)" /></div>
  <!-- The same Crossplane box as on the previous slide, at this slide's text size -->
  <div class="node node-md border-crossplane"><logo-crossplane class="w-[0.6em]" /> crossplane<br>provider-sql</div>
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

# kcp: The Year In Review

---

# For The Numberphiles

## Sept. 2025-2026 compared to Sept. 2024-2025

- **21** releases (vs 9)
- **489** merged PRs (+83%)
- **34** authors (23 first-time)
- **171** e2e tests (2.1×)

**Thank you to all 34 authors of the past year ❤️**

![The 34 authors](./assets/whats-new/contributors.png)

---

# We Established A Security Process

And it is not just for show:

- 12 Security Advisories published
- Several Issues have been reported by community members ❤️

<p class="takeaway">
That being said: If you have not already, please update to v0.33.2, <br> v0.32.5, or v0.31.6!
</p>

---

# Memory Per Empty Workspace Down 68%

Using cluster-aware garbage collection, fixes to ResourceQuotaController, and metrics cardinality: Memory of an empty workspace goes from **~9.8 -> 3.1 MiB** (starting v0.32.2)

![shard memory, v0.31.0 compared with v0.32.1-prerelease](./assets/whats-new/resource-quotas.png)

<FinePrint> We also fixed the bug where deletion of an empty workspace took forever :)</FinePrint>

---
clicks: 1
---

# Roadmap: LogicalCluster Migration (Alpha)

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

<!--
<FinePrint>kcp-dev/kcp #4191 · #4465 · #4548 · #4410 · #4412</FinePrint>
-->

<style>
/* The LogicalCluster rests in shard a, moves over to shard b, rests there and
   moves back, starting on the first click. Its data does the same from etcd a
   to etcd b, at the same moment. 22rem is the distance from one side to the
   other: a column (18rem) plus the gap between the two (4rem).

   3.5 rounds: three full round trips and then one last move to shard b, where
   `forwards` keeps the boxes. Any number ending in .5 ends on the right. */
.migrating {
  animation: migrate 6s ease-in-out 1.5 forwards;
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

# Fresh Out Of The Oven: Kubernetes 1.37 Features

- Large LIST and GET requests can now use data streaming, making them [more resource efficient](https://github.com/etcd-io/etcd/pull/21701) (requires etcd >= 3.7)

- Admission webhooks can no longer intercept (and interrupt) TokenReviews and SubjectAccessReviews

---

# There Are Many More Things, Sadly Cut For Time

- Virtual- & Cached Resources (alpha)
- Per-workspace authentication
- Cross-shard service accounts
- kcp-operator

---
layout: section
---

# kcp What’s Next

---

# Roadmap: De-Root’ing

## Self-contained workspaces

- **Goal:** the root shard stops being a single point of failure
- **Landed:** shards register in an admin workspace instead of the root workspace
- **Landed:** other shards start and restart while the root shard is down
- **Next:** resolve APIExport identities entirely without the root shard

<!--
<FinePrint>kcp-dev/kcp #4336 (epic) · #4374 · #4496 · #4347</FinePrint>
-->

---

# Roadmap: Distributed Cache

## Replication, regional reads

- **Today:** one cache server for all shards: a single point of failure and a scaling ceiling
- **Landed:** external store for the cache server, HA setup in kcp-operator
- **In progress:** several cache servers that replicate to each other
- **Next:** per-region caches and cache hierarchies

<!--
<FinePrint>kcp-dev/kcp #3821 (epic) · #4353 (work in progress) · #4055</FinePrint>
-->

---

# Roadmap: Capacity-Aware Placement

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

<!--
<FinePrint>kcp-dev/kcp #3472 · #4378</FinePrint>
-->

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

<!--
<FinePrint>kcp-dev/kcp #4397</FinePrint>
-->

---
layout: section
---

# Memory Moonshot: <br> ~100 KiB Per Workspace [#4402](https://github.com/kcp-dev/kcp/issues/4402)

---
layout: two-cols
cols: 9fr 4fr
---

# Wrapping Up

We are really getting traction with the project.

Get in touch via #kcp-users Slack or visit our Community Meeting every other Thursday.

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

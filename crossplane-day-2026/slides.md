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

## Made interesting for Crossplane Users ;)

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
clickAnimation: fade-in right
---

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

## In accordance with the [CNCF Platforms White Paper](https://cloudnativeplatforms.com/whitepapers/platforms/)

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

# TODO the slide with the single binary content

--- 

# TODO the slide which shows that you can break tenancy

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

--- 
layout: section
---

# kcp: The Year in Review

## Here I tell you now why we are so great

---

# For The Numberphiles

- **21** releases (vs 9)
- **489** merged PRs (+83%)
- **34** authors (23 first-time)
- **171** e2e tests (2.1×)

**Thank you to all 34 authors ❤️**

![The 34 authors](./assets/whats-new/contributors.png)

---

# Two CVEs fixed on every release line

- **CVE-2026-61682 · Critical:** Front-proxy X-Remote-\* headers
- **CVE-2026-39429 · High:** Cache server authn/authz
- **TBD · TBD:** Thank you for your submissions!

<p class="takeaway">6+ dependency CVEs patched</p>

---
layout: section
---

# Performance Improvements

---

# Memory per empty workspace down 68%

- **−68%** memory per empty workspace (9.8 → 3.1 MiB)
- **−57%** root shard replica peak memory (~112 → <48 GiB)
- **−42%** median boot time (12.2 → 7.1 s)

---

# What changes with cluster-aware GC (v0.32.0+)
## Memory Consumption lowers from ~9.8 MiB to ~3.1 MiB per empty workspace

<div class="grid grid-cols-2 gap-10 px-16">
  <div><img src="./assets/whats-new/gc-memory-v0.30.3.png" class="h-62 mx-auto" /><p class="caption text-center">kcp v0.30.3</p></div>
  <div><img src="./assets/whats-new/gc-memory-v0.32.0.png" class="h-62 mx-auto" /><p class="caption text-center">kcp v0.32.0</p></div>
</div>

---

# What changes with cluster-aware GC (v0.32.0+)
## Overall GPU spikes are ~50% lower

<div class="grid grid-cols-2 gap-10 px-16">
  <div><img src="./assets/whats-new/gc-cpu-v0.30.3.png" class="h-62 mx-auto" /><p class="caption text-center">kcp v0.30.3</p></div>
  <div><img src="./assets/whats-new/gc-cpu-v0.32.0.png" class="h-62 mx-auto" /><p class="caption text-center">kcp v0.32.0</p></div>
</div>

---

# After fixing Resource Quotas (v0.32.2+)

![shard memory, v0.31.0 compared with v0.32.1-prerelease](./assets/whats-new/resource-quotas.png)

---

# Fixes beyond memory at 10k workspaces

| Metric                    | Before         | After        |
| ------------------------- | -------------- | ------------ |
| Delete 10k-workspace tree | ~1 hour        | Immediate    |
| Metrics series            | +165k, growing | 140k less    |
| CPU spikes on create      | Baseline       | ~50% lower   |
| Cold start                | 30–60 s        | ~30 s faster |

---

# Also shipped this year

- Virtual & Cached Resources (alpha)
- Per-workspace authentication
- Cross-shard service accounts
- Logical cluster migration (alpha)
- Staging repos/Monorepo
- kcp-operator

---

# Updates from the ecosystem

<div class="grid grid-cols-2 gap-10">
<div>

### kcp-operator

**21 releases**

v0.3 → v0.10 · ~110 merged PRs

- External virtual workspaces
- HA cache server, external etcd
- Importable controllers

</div>
<div>

### contrib-virtual-workspaces

**3 new VWs** (more coming)

New repo · v0.1.0 in Sep 2026

- Access: which workspaces can I see?
- MCP, scoped to the caller
- Ephemeral: never hits etcd

</div>
</div>

---
layout: section
---

# kcp What’s Next

Built on what landed this year

---

# Roadmap: five underway, two requested

<div class="grid grid-cols-[3fr_2fr] gap-10">
<div>

### Underway

- **Migration:** Beta, then rebalancing
- **De-root’ing:** Self-contained workspaces
- **Distributed cache:** Replication, regional reads
- **Scheduling:** Capacity-aware placement
- **Capacity control:** Soft and hard shard limits

</div>
<div>

### Requested by several adopters, not started yet

- Services/cross-producer\* dependencies
- Priority and fairness across logical clusters

</div>
</div>

<FinePrint>* Producer = provider</FinePrint>

---

# Roadmap: Migration
## Beta, then rebalancing

- **Landed:** `LogicalClusterMigration` moves a logical cluster to another shard (alpha)
- **Hardened since:** cancel a running migration, checksum the copy before the origin is cleaned up
- **Next:** online migration that only blocks access for the cutover, and keeps wildcard watches open
- **Then:** use it to rebalance logical clusters across shards

<FinePrint>kcp-dev/kcp #4191 · #4465 · #4548 · #4410 · #4412</FinePrint>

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

# Roadmap: Scheduling
## Capacity-aware placement

- **Today:** a new workspace lands on a random shard
- **Landed:** shards can be cordoned, and full shards are skipped
- **Next:** the scheduler knows how many logical clusters each shard holds, so fresh shards fill up first
- **Next:** shard heartbeats: an offline shard turns `NotReady` and gets no new workspaces

<FinePrint>kcp-dev/kcp #4371 · #4378 · #4256 · #4336 · platform-mesh/backlog #333</FinePrint>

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

# Next target: <100 KiB per workspace
## 3.1 MiB → <100 KiB memory per empty workspace (#4402)

- Drop duplicate object copies
- Automated load test every release

---
layout: statement
class: shout
---

# BACKUP

#!/usr/bin/env fish

abbr -a d1 "export KUBECONFIG=.kcp/admin.kubeconfig"
abbr -a d2 "k config view --minify"
abbr -a d3 "k create configmap foo"
abbr -a d4 "k get configmap foo"
abbr -a d5 "k create workspace demo"
abbr -a d6 "k get workspace"
abbr -a d7 "k ws :root:demo"
abbr -a d8 "k config view --minify"
abbr -a d9 "k get configmap foo"

# TODO maybe show CRDs?

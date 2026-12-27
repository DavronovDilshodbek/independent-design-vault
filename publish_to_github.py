#!/usr/bin/env python3
"""Publish this entire collection as ONE GitHub repository.

Requires: Python 3.9+, Git, GitHub CLI (`gh`) and `gh auth login`.
The script creates a new repository by default. Existing targets are never overwritten.
"""
from __future__ import annotations
import argparse, json, shutil, subprocess, sys
from pathlib import Path
ROOT=Path(__file__).resolve().parent

def run(args, capture=False):
    return subprocess.run(args,cwd=ROOT,text=True,encoding='utf-8',errors='replace',capture_output=capture)

def main():
    ap=argparse.ArgumentParser(description='Publish FORM / FUNCTION as one GitHub repository.')
    ap.add_argument('--name',default='independent-design-vault',help='New repository name')
    ap.add_argument('--private',action='store_true',help='Create a private repository')
    ap.add_argument('--dry-run',action='store_true',help='Validate and show actions without pushing')
    args=ap.parse_args()
    missing=[x for x in ('git','gh') if not shutil.which(x)]
    if missing: raise SystemExit('Missing tools: '+', '.join(missing)+'. Install Git and GitHub CLI first.')
    auth=run(['gh','auth','status'],True)
    if auth.returncode: raise SystemExit('GitHub CLI is not authenticated. Run: gh auth login')
    user=run(['gh','api','user','--jq','.login'],True)
    owner=user.stdout.strip()
    if not owner: raise SystemExit('Could not read the authenticated GitHub username.')
    full=f'{owner}/{args.name}'
    exists=run(['gh','repo','view',full,'--json','name'],True)
    if exists.returncode==0:
        raise SystemExit(f'{full} already exists. Nothing was changed. Choose another --name or inspect that repo manually.')
    if not (ROOT/'projects').is_dir() or len(list((ROOT/'projects').glob('*/index.html'))) != 100:
        raise SystemExit('Project integrity check failed: expected exactly 100 project index pages.')
    print(f'Target: https://github.com/{full}')
    print(f'Visibility: {"private" if args.private else "public"}')
    print('Payload: 100 projects + root gallery + documentation')
    if args.dry_run:
        print('DRY RUN: no repository created and no files pushed.')
        return 0
    if not (ROOT/'.git').exists():
        r=run(['git','init','-b','main'],True)
        if r.returncode: raise SystemExit(r.stderr)
    for cmd in (['git','add','-A'],['git','config','user.name',owner],['git','config','user.email',f'{owner}@users.noreply.github.com']):
        r=run(cmd,True)
        if r.returncode: raise SystemExit(r.stderr)
    status=run(['git','status','--porcelain'],True)
    if status.stdout.strip():
        r=run(['git','commit','-m','Launch FORM / FUNCTION independent design vault'],True)
        if r.returncode: raise SystemExit(r.stderr)
    create=['gh','repo','create',full,'--public' if not args.private else '--private','--description','100 independent, non-figurative static web design projects and tools','--source',str(ROOT),'--remote','origin','--push']
    r=run(create,True)
    if r.returncode: raise SystemExit(r.stderr or 'GitHub publish failed.')
    print(f'Published: https://github.com/{full}')
    print(f'Pages can be enabled in Settings → Pages → Deploy from branch → main / root.')
    return 0
if __name__=='__main__': raise SystemExit(main())

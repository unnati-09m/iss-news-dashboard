#!/bin/bash
git update-ref -d HEAD
git add .
GIT_AUTHOR_DATE="2026-05-08T18:14:00+0530" GIT_COMMITTER_DATE="2026-05-08T18:14:00+0530" git commit -m "Initial commit: ISS News Dashboard"
git push -u origin main --force

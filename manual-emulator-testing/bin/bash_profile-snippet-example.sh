# snippet suggested for .vscode to load .env.local variables in a project directory.
# Used in Users/paulsons/dev/tl3/gb-pocs/TaskForm
if [ -f "$PWD/.env.local" ]; then
  set -a
  . "$PWD/.env.local"
  set +a
fi


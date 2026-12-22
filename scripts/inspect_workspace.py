import os
import sys
import json

def inspect():
    files_info = []
    for root, dirs, files in os.walk("."):
        # Skip hidden directories like .git
        dirs[:] = [d for d in dirs if not d.startswith('.')]
        for f in files:
            if not f.startswith('.'):
                path = os.path.join(root, f)
                files_info.append(path)
    print(json.dumps(files_info, indent=2))

if __name__ == "__main__":
    inspect()

# EvalMeter Package Structure

## 📁 Directory Layout

```
evalmeter/
├── evalmeter/              # Main Python package
│   ├── __init__.py
│   ├── cli.py             # CLI interface
│   ├── core/              # Core evaluation logic
│   │   ├── evaluators/    # All 12 evaluators
│   │   ├── data_loader.py
│   │   ├── evaluator.py
│   │   └── bedrock_client.py
│   ├── storage/           # Database and models
│   │   ├── database.py
│   │   └── models.py
│   ├── api/               # FastAPI server
│   │   └── server.py
│   └── utils/             # Configuration
│       └── config.py
├── ui/                    # React web interface
│   ├── src/
│   ├── public/
│   └── package.json
├── examples/              # Example data and scripts
│   ├── basic_usage.py
│   ├── quick_test.py
│   ├── run_tests.py
│   ├── test_data_qa.csv
│   ├── test_data_basic.csv
│   ├── test_data_code.csv
│   ├── test_data_mixed_quality.csv
│   ├── sample_data.csv
│   ├── test_data.json
│   ├── test_data.jsonl
│   └── README.md
├── docs/                  # Documentation
│   └── EVALUATORS.md      # Complete evaluators reference
├── README.md              # Main documentation
├── LICENSE                # MIT License
├── CHANGELOG.md           # Version history
├── CONTRIBUTING.md        # Contribution guidelines
├── pyproject.toml         # Package configuration
├── MANIFEST.in            # Package manifest
├── .gitignore             # Git ignore patterns
└── start-ui.sh            # UI startup script
```

## 📄 Key Files

### Essential Documentation
- **README.md** - Main package documentation with quick start
- **LICENSE** - MIT License
- **CHANGELOG.md** - Version history
- **CONTRIBUTING.md** - How to contribute
- **docs/EVALUATORS.md** - Complete evaluators reference

### Configuration
- **pyproject.toml** - Package metadata, dependencies, entry points
- **MANIFEST.in** - Files to include in distribution
- **.gitignore** - Files to ignore in git

### Scripts
- **start-ui.sh** - Starts both API and React UI

### Examples
- **examples/** - Sample data files and usage scripts
- **examples/README.md** - Examples documentation

## 🚀 Entry Points

Defined in `pyproject.toml`:

```toml
[project.scripts]
evalmeter = "evalmeter.cli:main"
evalmeter-api = "evalmeter.api.server:main"
```

### CLI Commands
- `evalmeter run` - Run evaluations
- `evalmeter list` - List experiments
- `evalmeter show` - Show experiment details
- `evalmeter evaluators` - List available evaluators

### API Server
- `evalmeter-api` - Start FastAPI server on port 8000

## 📦 Distribution

When building the package (`python -m build`), these files are included:
- All Python files in `evalmeter/`
- Documentation files (README, LICENSE, CHANGELOG, CONTRIBUTING)
- Example files in `examples/`
- Documentation in `docs/`

Excluded from distribution:
- `.git/`, `.venv/`, `__pycache__/`
- Development scripts
- Node modules
- Build artifacts

## 🎯 For Users

After `pip install evalmeter`, users get:
- ✅ CLI commands (`evalmeter`, `evalmeter-api`)
- ✅ Python API (`from evalmeter import Evaluator`)
- ✅ All 12 evaluators
- ✅ Example data files
- ✅ Documentation

## 🔧 For Developers

Clone the repository and:
```bash
pip install -e ".[dev]"  # Install with dev dependencies
```

Development dependencies include:
- pytest - Testing
- black - Code formatting
- ruff - Linting
- mypy - Type checking

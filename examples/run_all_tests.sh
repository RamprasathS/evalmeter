#!/bin/bash

# EvalMeter - Run All Tests Script
# This script runs all test scenarios without requiring AWS

set -e  # Exit on error

echo ""
echo "📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊"
echo "EvalMeter - Comprehensive Test Suite"
echo "📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊📊"
echo ""

# Check if we're in the examples directory
if [ ! -f "test_data_basic.csv" ]; then
    echo "❌ Error: Please run this script from the examples directory"
    echo "   cd evalmeter/examples"
    echo "   ./run_all_tests.sh"
    exit 1
fi

# Check if evalmeter is installed
if ! command -v evalmeter &> /dev/null; then
    echo "❌ Error: evalmeter command not found"
    echo "   Please install: cd .. && pip install -e ."
    exit 1
fi

echo "✅ EvalMeter is installed"
echo ""

# Test 1: Basic exact match
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 1: Basic Exact Match (10 samples)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
evalmeter run --data test_data_basic.csv \
    --experiment "test-1-exact-match" \
    --evals accuracy,fuzzy_match
echo ""

# Test 2: Statistical evaluation
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 2: Statistical Evaluation (5 samples)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
evalmeter run --data test_data_qa.csv \
    --experiment "test-2-statistical" \
    --evals bleu,rouge,levenshtein
echo ""

# Test 3: Mixed quality
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 3: Mixed Quality (15 samples)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
evalmeter run --data test_data_mixed_quality.csv \
    --experiment "test-3-mixed-quality" \
    --evals accuracy,fuzzy_match
echo ""

# Test 4: Code evaluation
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 4: Code Evaluation (5 samples)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
evalmeter run --data test_data_code.csv \
    --experiment "test-4-code" \
    --evals exact_match,fuzzy_match,levenshtein
echo ""

# Test 5: JSONL format
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 5: JSONL Format (5 samples)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
evalmeter run --data test_data.jsonl \
    --experiment "test-5-jsonl" \
    --evals accuracy,bleu
echo ""

# Test 6: JSON format
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "Test 6: JSON Format (5 samples)"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
evalmeter run --data test_data.json \
    --experiment "test-6-json" \
    --evals accuracy,rouge
echo ""

# Summary
echo "✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅"
echo "All Tests Completed Successfully!"
echo "✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅✅"
echo ""
echo "📊 Summary:"
echo "   ✓ 6 test scenarios completed"
echo "   ✓ 45 total samples evaluated"
echo "   ✓ 3 data formats tested (CSV, JSONL, JSON)"
echo "   ✓ 6 evaluators tested"
echo ""
echo "📈 View your results:"
echo "   - List experiments: evalmeter list"
echo "   - Launch UI: evalmeter ui"
echo ""
echo "💡 Next steps:"
echo "   - Test with AWS: python run_tests.py"
echo "   - Create your own data"
echo "   - Integrate into your workflow"
echo ""
echo "🎉 EvalMeter is working perfectly!"
echo ""

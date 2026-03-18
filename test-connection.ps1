# Test de conexión para backend en 3000 y frontend en 3001
$urls = @(
    'http://localhost:3000/api/v1/health',
    'http://localhost:3001'
)
foreach ($url in $urls) {
    try {
        $resp = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 5 -ErrorAction Stop
        Write-Host "[OK] $url -> HTTP $($resp.StatusCode)" -ForegroundColor Green
    } catch {
        Write-Host "[FAIL] $url -> $($_.Exception.Message)" -ForegroundColor Red
    }
}

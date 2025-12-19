# PowerShell script to stop any process using port 5000

Write-Host "🔍 Checking for processes using port 5000..." -ForegroundColor Yellow

$processes = netstat -ano | findstr :5000 | Select-String -Pattern "LISTENING"

if ($processes) {
    Write-Host "✅ Found process(es) using port 5000" -ForegroundColor Green
    
    foreach ($line in $processes) {
        # Extract PID (last number in the line)
        $pid = ($line -split '\s+')[-1]
        
        Write-Host "🛑 Killing process with PID: $pid" -ForegroundColor Red
        taskkill /PID $pid /F
    }
    
    Write-Host "✅ Port 5000 is now free!" -ForegroundColor Green
    Write-Host ""
    Write-Host "You can now start your server with: npm start" -ForegroundColor Cyan
} else {
    Write-Host "✅ Port 5000 is already free!" -ForegroundColor Green
}


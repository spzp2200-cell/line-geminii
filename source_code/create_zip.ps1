$zipName = "source_code.zip"
$exclude = @("node_modules", "dist", ".git", "*.zip", "temp_github")

Get-ChildItem -Path . -Exclude $exclude | Compress-Archive -DestinationPath $zipName -Force
Write-Host "Created $zipName"

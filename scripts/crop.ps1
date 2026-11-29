Add-Type -AssemblyName System.Drawing
$filePath = "C:/Users/badhe/.gemini/antigravity/brain/9bee4f0e-772a-4989-9d4a-54cc88a0fe82/.user_uploaded/media_1795895558747_0d5b36f7.jpg"
$img = [System.Drawing.Image]::FromFile($filePath)
$bmp = New-Object System.Drawing.Bitmap($img)
Write-Host "Uploaded Dims: $($bmp.Width) x $($bmp.Height)"

$cropY = $bmp.Height - 1
for ($y = $bmp.Height - 1; $y -ge 0; $y -= 1) {
    $c = $bmp.GetPixel([int]($bmp.Width / 2), $y)
    if ($c.R -lt 240 -or $c.G -lt 240 -or $c.B -lt 240) {
        $cropY = $y
        break
    }
}
Write-Host "Non-white row ends at Y: $cropY (Total height: $($bmp.Height))"
$img.Dispose()
$bmp.Dispose()

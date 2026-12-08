# Render da parte 5 do Ivou em blocos (pula os blocos prontos: se cair, é só rodar de novo). Rodar em projeto/ivou-parte5.
$ErrorActionPreference = "Stop"
$est = Resolve-Path "..\estudio"
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$out = Join-Path $PWD "blocos"
New-Item -ItemType Directory -Force $out | Out-Null
Push-Location $est
if (-not (Test-Path "out\ivou5\bundle\index.html")) { & npx.cmd remotion bundle src/index.ts --out-dir out/ivou5/bundle }
$total = 4950; $step = 126
for ($a = 0; $a -lt $total; $a += $step) {
  $b = [Math]::Min($a + $step, $total) - 1
  $f = Join-Path $out ("b_{0:D4}.mp4" -f $a)
  if (Test-Path $f) { continue }
  & npx.cmd remotion render out/ivou5/bundle Ivou5 "$f.tmp.mp4" --codec h264 --crf 16 --scale 1.3333333333333333 --gl=angle --concurrency=1 "--frames=$a-$b" "--browser-executable=$chrome" --log=error
  Move-Item "$f.tmp.mp4" $f
  Write-Output "bloco $a-$b ok $(Get-Date -Format HH:mm:ss)"
}
Pop-Location

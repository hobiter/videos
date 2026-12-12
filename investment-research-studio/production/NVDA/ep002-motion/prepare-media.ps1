$ErrorActionPreference = 'Stop'
$projectMedia = Join-Path $PSScriptRoot '../../../sourceMedia'
$previewMedia = Join-Path $PSScriptRoot 'media'
$photos = @(
    'jensenOnHerring/HYqRYD5bcAA8GXL.jpg',
    'jensenOnHerring/HYqRYD4bgAAPHan.jpg',
    'NVDACrushed.jpg'
)
New-Item -ItemType Directory -Force -Path $previewMedia | Out-Null
foreach ($photo in $photos) {
    Copy-Item -LiteralPath (Join-Path $projectMedia $photo) -Destination $previewMedia
}

$mandarin = Join-Path $projectMedia 'NVDAChNera88Sec.m4a'
if (Test-Path -LiteralPath $mandarin) {
    $videoTools = Join-Path $PSScriptRoot '../../../video/node_modules/@remotion/compositor-win32-x64-msvc'
    $duration = & (Join-Path $videoTools 'ffprobe.exe') -v error -show_entries format=duration -of csv=p=0 $mandarin
    if ($LASTEXITCODE -ne 0) { throw 'Unable to probe the Mandarin recording.' }
    $seconds = [double]::Parse($duration.Trim(), [Globalization.CultureInfo]::InvariantCulture)
    $samples = [long]([Math]::Ceiling($seconds * 30) * 1600)
    & (Join-Path $videoTools 'ffmpeg.exe') -v error -y -i $mandarin -ar 48000 -af "apad=whole_len=$samples" -c:a pcm_s16le (Join-Path $previewMedia 'narration-zh.wav')
    if ($LASTEXITCODE -ne 0) { throw 'Unable to prepare the Mandarin recording.' }
}

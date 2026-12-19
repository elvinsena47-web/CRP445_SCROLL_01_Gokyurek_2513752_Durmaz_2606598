# Tum ekranin goruntusunu (gorev cubugundaki saat ve tarihle) numarali olarak kaydeder.
# Kullanim:  powershell -ExecutionPolicy Bypass -File docs/ekran_goruntuleri/cek.ps1 P01 story_json_vectors "vectors ciktisi"
param([Parameter(Mandatory)][string]$Asama, [Parameter(Mandatory)][string]$Ad, [string]$Aciklama = "")
Add-Type -AssemblyName System.Windows.Forms, System.Drawing
Add-Type -Namespace W -Name Dpi -MemberDefinition '[DllImport("user32.dll")] public static extern bool SetProcessDPIAware();'
[W.Dpi]::SetProcessDPIAware() | Out-Null
$dir = $PSScriptRoot
$n = (Get-ChildItem $dir -Filter '*.png' | Measure-Object).Count + 1
$file = '{0:D2}_{1}_{2}.png' -f $n, $Asama, $Ad
$b = [System.Windows.Forms.SystemInformation]::VirtualScreen
$bmp = New-Object System.Drawing.Bitmap $b.Width, $b.Height
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.CopyFromScreen($b.Left, $b.Top, 0, 0, $bmp.Size)
$bmp.Save((Join-Path $dir $file), [System.Drawing.Imaging.ImageFormat]::Png)
$g.Dispose(); $bmp.Dispose()
$satir = '| {0:D2} | {1} | {2} | `{3}` | {4} |' -f $n, $Asama, (Get-Date -Format 'yyyy-MM-dd HH:mm'), $file, $Aciklama
Add-Content -Path (Join-Path $dir 'LISTE.md') -Value $satir -Encoding utf8
Write-Output "Kaydedildi: $file"

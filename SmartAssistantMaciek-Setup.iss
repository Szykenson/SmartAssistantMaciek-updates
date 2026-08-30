#define MyAppName "Smart Assistant Maciek"
#define MyAppVersion "3.43.50"
#define MyAppPublisher "Smart Assistant Maciek"
#define MyAppExeName "SmartAssistantMaciek.exe"
#ifdef ReleaseSelfTest
  #define MyAppId "{41897346-A49E-4B30-A175-B266FFAD28D0}"
#else
  #define MyAppId "{86A07D80-1CC3-4D05-B0F2-DFDB1F0C8D3F}"
#endif

[Setup]
#ifdef ReleaseSelfTest
AppId={{41897346-A49E-4B30-A175-B266FFAD28D0}
#else
AppId={{86A07D80-1CC3-4D05-B0F2-DFDB1F0C8D3F}
#endif
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppVerName={#MyAppName} {#MyAppVersion}
AppPublisher={#MyAppPublisher}
#ifdef ReleaseSelfTest
DefaultDirName=C:\Maciek\installer-self-test-target
#else
DefaultDirName={autopf}\Smart Assistant Maciek
#endif
DefaultGroupName={#MyAppName}
OutputDir=C:\Maciek\installer-final
#ifdef ReleaseSelfTest
OutputBaseFilename=SmartAssistantMaciek-SelfTest-{#MyAppVersion}
#else
OutputBaseFilename=SmartAssistantMaciek-Installer-{#MyAppVersion}
#endif
SetupIconFile=C:\Maciek\app_icon.ico
UninstallDisplayName={#MyAppName} {#MyAppVersion}
UninstallDisplayIcon={app}\{#MyAppExeName}
UninstallFilesDir={app}\Uninstall
Compression=lzma2/ultra64
SolidCompression=yes
WizardStyle=modern
#ifdef ReleaseSelfTest
PrivilegesRequired=lowest
#else
PrivilegesRequired=admin
#endif
ArchitecturesAllowed=x64compatible
#ifndef ReleaseSelfTest
ArchitecturesInstallIn64BitMode=x64compatible
#endif
CloseApplications=force
CloseApplicationsFilter={#MyAppExeName}
RestartApplications=no
UsePreviousAppDir=yes
UsePreviousGroup=yes
UsePreviousTasks=yes
DisableDirPage=auto
DisableProgramGroupPage=yes
DirExistsWarning=no
SetupLogging=yes
ShowLanguageDialog=no
VersionInfoVersion={#MyAppVersion}
VersionInfoCompany={#MyAppPublisher}
VersionInfoDescription=Instalator i aktualizator aplikacji {#MyAppName}
VersionInfoProductName={#MyAppName}
VersionInfoProductVersion={#MyAppVersion}

[Languages]
Name: "polish"; MessagesFile: "compiler:Languages\Polish.isl"

[Messages]
ButtonNext=&Dalej
ButtonBack=&Wstecz
ButtonCancel=Anuluj
ButtonInstall=&Zainstaluj teraz
ButtonFinish=&ZakoĹ„cz

[Tasks]
Name: "desktopicon"; Description: "Dodaj skrĂłt na pulpicie"; GroupDescription: "SkrĂłty:"; Flags: unchecked

[Files]
Source: "C:\Maciek\dist-final\SmartAssistantMaciek\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "C:\Maciek\tools\BleachBit-Portable\*"; DestDir: "{app}\Cleaner\BleachBit-Portable"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "C:\Maciek\LibreHardwareMonitor\*"; DestDir: "{app}\LibreHardwareMonitor"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "C:\Maciek\gsmartcontrol-2.0.2-win64\gsmartcontrol-2.0.2-win64\*"; DestDir: "{app}\GSmartControl"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "C:\Maciek\THIRD_PARTY_NOTICES.txt"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"
Name: "{group}\Odinstaluj {#MyAppName}"; Filename: "{app}\Uninstall\unins000.exe"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; WorkingDir: "{app}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "Uruchom {#MyAppName} {#MyAppVersion}"; Flags: nowait postinstall skipifsilent

[Code]
var
  PreviousVersion: String;
  InstallMode: String;
  IsExistingInstall: Boolean;
  ReleasePage: TWizardPage;
  ReleaseTitle: TNewStaticText;
  ReleaseVersion: TNewStaticText;
  ReleaseBody: TNewStaticText;
  SafetyPanel: TPanel;
  SafetyText: TNewStaticText;
  MaintenanceText: TNewStaticText;
  UninstallButton: TNewButton;
  UninstallLaunched: Boolean;

function ReadPreviousVersion(): Boolean;
var
  LegacyBat: String;
begin
  Result := RegQueryStringValue(
    HKLM64,
    'Software\Microsoft\Windows\CurrentVersion\Uninstall\{#MyAppId}_is1',
    'DisplayVersion', PreviousVersion
  );
  if not Result then
    Result := RegQueryStringValue(
      HKCU,
      'Software\Microsoft\Windows\CurrentVersion\Uninstall\{#MyAppId}_is1',
      'DisplayVersion', PreviousVersion
    );
  if not Result then
  begin
    LegacyBat := ExpandConstant('{autopf}\Smart Assistant Maciek\start.bat');
    Result := FileExists(LegacyBat);
    if Result then
      PreviousVersion := 'starsza (brak numeru)';
  end;
end;

function FindUninstaller(): String;
begin
  Result := ExpandConstant('{app}\Uninstall\unins000.exe');
  if not FileExists(Result) then
    Result := ExpandConstant('{app}\unins000.exe');
  if not FileExists(Result) then
    Result := '';
end;

procedure UninstallButtonClick(Sender: TObject);
var
  Uninstaller: String;
  ResultCode: Integer;
begin
  Uninstaller := FindUninstaller();
  if Uninstaller = '' then
  begin
    MsgBox(
      'Nie znaleziono deinstalatora poprzedniej wersji. MoĹĽesz kontynuowaÄ‡ naprawÄ™, ' +
      'a nastÄ™pnie ponownie uĹĽyÄ‡ opcji odinstalowania.',
      mbError, MB_OK
    );
    exit;
  end;
  if MsgBox(
    'OdinstalowaÄ‡ Smart Assistant Maciek?' + #13#10 + #13#10 +
    'Pliki aplikacji zostanÄ… usuniÄ™te. Lokalne ustawienia uĹĽytkownika pozostanÄ…, ' +
    'aby moĹĽna je byĹ‚o wykorzystaÄ‡ po ponownej instalacji.',
    mbConfirmation, MB_YESNO
  ) <> IDYES then
    exit;
  if Exec(Uninstaller, '', '', SW_SHOW, ewNoWait, ResultCode) then
  begin
    UninstallLaunched := True;
    WizardForm.Close();
  end
  else
    MsgBox('Nie udaĹ‚o siÄ™ uruchomiÄ‡ deinstalatora.', mbError, MB_OK);
end;

procedure AddReleasePage();
begin
  ReleasePage := CreateCustomPage(
    wpWelcome,
    'Smart Assistant Maciek {#MyAppVersion}',
    'Co nowego w tej wersji'
  );

  ReleaseTitle := TNewStaticText.Create(ReleasePage);
  ReleaseTitle.Parent := ReleasePage.Surface;
  ReleaseTitle.Left := 0;
  ReleaseTitle.Top := 8;
  ReleaseTitle.Width := ReleasePage.SurfaceWidth;
  ReleaseTitle.Height := 30;
  ReleaseTitle.AutoSize := False;
  ReleaseTitle.Caption := 'Szybszy, stabilniejszy i gotowy do wydania';
  ReleaseTitle.Font.Size := 14;
  ReleaseTitle.Font.Style := [fsBold];
  ReleaseTitle.Font.Color := $00A4632C;

  ReleaseVersion := TNewStaticText.Create(ReleasePage);
  ReleaseVersion.Parent := ReleasePage.Surface;
  ReleaseVersion.Left := 0;
  ReleaseVersion.Top := 44;
  ReleaseVersion.Width := ReleasePage.SurfaceWidth;
  ReleaseVersion.Caption := InstallMode;
  ReleaseVersion.Font.Style := [fsBold];

  ReleaseBody := TNewStaticText.Create(ReleasePage);
  ReleaseBody.Parent := ReleasePage.Surface;
  ReleaseBody.Left := 0;
  ReleaseBody.Top := 76;
  ReleaseBody.Width := ReleasePage.SurfaceWidth;
  ReleaseBody.Height := 132;
  ReleaseBody.AutoSize := False;
  ReleaseBody.WordWrap := True;
  ReleaseBody.Caption :=
    'â€˘ odporniejsza analiza dyskĂłw i dziaĹ‚anie na rĂłĹĽnych komputerach' + #13#10 +
    'â€˘ lepsze wyszukiwanie oraz sortowanie znalezionych folderĂłw' + #13#10 +
    'â€˘ szybki i peĹ‚ny tryb skanowania bezpieczeĹ„stwa' + #13#10 +
    'â€˘ poprawione wykrywanie Ollamy, Llamy, ESET i innych silnikĂłw' + #13#10 +
    'â€˘ stabilniejsze wykrywanie dyskĂłw bez potrzeby restartowania aplikacji';

  SafetyPanel := TPanel.Create(ReleasePage);
  SafetyPanel.Parent := ReleasePage.Surface;
  SafetyPanel.Left := 0;
  SafetyPanel.Top := ReleasePage.SurfaceHeight - 104;
  SafetyPanel.Width := ReleasePage.SurfaceWidth;
  SafetyPanel.Height := 66;
  SafetyPanel.BevelOuter := bvLowered;

  SafetyText := TNewStaticText.Create(SafetyPanel);
  SafetyText.Parent := SafetyPanel;
  SafetyText.Left := 14;
  SafetyText.Top := 12;
  SafetyText.Width := SafetyPanel.Width - 28;
  SafetyText.Height := 44;
  SafetyText.AutoSize := False;
  SafetyText.WordWrap := True;
  SafetyText.Caption :=
    'âś“ Ustawienia, wybĂłr AI i preferencje zostanÄ… zachowane. ' +
    'Instalator podmieni tylko pliki aplikacji.';
  SafetyText.Font.Style := [fsBold];
  SafetyText.Font.Color := $00538A35;

  MaintenanceText := TNewStaticText.Create(ReleasePage);
  MaintenanceText.Parent := ReleasePage.Surface;
  MaintenanceText.Left := 0;
  MaintenanceText.Top := ReleasePage.SurfaceHeight - 31;
  MaintenanceText.Width := ReleasePage.SurfaceWidth - 154;
  MaintenanceText.Height := 25;
  MaintenanceText.AutoSize := False;
  MaintenanceText.Caption := 'Instalacja  â€˘  Aktualizacja  â€˘  Naprawa  â€˘  Odinstalowanie';
  MaintenanceText.Font.Style := [fsBold];

  UninstallButton := TNewButton.Create(ReleasePage);
  UninstallButton.Parent := ReleasePage.Surface;
  UninstallButton.Left := ReleasePage.SurfaceWidth - 145;
  UninstallButton.Top := ReleasePage.SurfaceHeight - 36;
  UninstallButton.Width := 145;
  UninstallButton.Height := 27;
  UninstallButton.Caption := 'Odinstaluj aplikacjÄ™';
  UninstallButton.Visible := IsExistingInstall;
  UninstallButton.OnClick := @UninstallButtonClick;
end;

procedure InitializeWizard();
begin
  IsExistingInstall := ReadPreviousVersion();
  if not IsExistingInstall then
    InstallMode := 'Nowa instalacja â€˘ wersja {#MyAppVersion}'
  else if PreviousVersion = '{#MyAppVersion}' then
    InstallMode := 'Naprawa instalacji â€˘ wersja {#MyAppVersion}'
  else
    InstallMode := 'Aktualizacja â€˘ ' + PreviousVersion + '  â†’  {#MyAppVersion}';

  WizardForm.Caption := InstallMode + ' â€” {#MyAppName}';
  WizardForm.WelcomeLabel1.Caption := 'Smart Assistant Maciek';
  if not IsExistingInstall then
    WizardForm.WelcomeLabel2.Caption :=
      'Kreator zainstaluje wersjÄ™ {#MyAppVersion} i utworzy jednÄ…, poprawnie aktualizowanÄ… kopiÄ™ aplikacji.'
  else if PreviousVersion = '{#MyAppVersion}' then
    WizardForm.WelcomeLabel2.Caption :=
      'Wersja {#MyAppVersion} jest juĹĽ zainstalowana. Kreator sprawdzi i naprawi pliki aplikacji.'
  else
    WizardForm.WelcomeLabel2.Caption :=
      'Wykryto wersjÄ™ ' + PreviousVersion + '. Zostanie bezpiecznie zaktualizowana do {#MyAppVersion}.';

  WizardForm.WelcomeLabel1.Font.Size := 18;
  WizardForm.WelcomeLabel1.Font.Style := [fsBold];
  WizardForm.WelcomeLabel1.Font.Color := $00A4632C;
  AddReleasePage();
end;

procedure CancelButtonClick(CurPageID: Integer; var Cancel, Confirm: Boolean);
begin
  if UninstallLaunched then
    Confirm := False;
end;

function UpdateReadyMemo(
  Space, NewLine, MemoUserInfoInfo, MemoDirInfo, MemoTypeInfo,
  MemoComponentsInfo, MemoGroupInfo, MemoTasksInfo: String): String;
begin
  Result := InstallMode + NewLine + NewLine +
    'Folder aplikacji:' + NewLine + Space + ExpandConstant('{app}') + NewLine + NewLine;
  if IsExistingInstall then
    Result := Result +
      'Co siÄ™ stanie:' + NewLine +
      Space + 'â€˘ dziaĹ‚ajÄ…ca aplikacja zostanie zamkniÄ™ta' + NewLine +
      Space + 'â€˘ pliki programu zostanÄ… podmienione' + NewLine +
      Space + 'â€˘ ustawienia uĹĽytkownika pozostanÄ… bez zmian' + NewLine
  else
    Result := Result +
      'Co siÄ™ stanie:' + NewLine +
      Space + 'â€˘ aplikacja zostanie zainstalowana' + NewLine +
      Space + 'â€˘ skrĂłt pojawi siÄ™ w menu Start' + NewLine;
  if MemoTasksInfo <> '' then
    Result := Result + NewLine + MemoTasksInfo;
end;

procedure CurPageChanged(CurPageID: Integer);
begin
  if CurPageID = wpWelcome then
    WizardForm.NextButton.Caption := 'Zaczynamy  â€ş'
  else if CurPageID = ReleasePage.ID then
    WizardForm.NextButton.Caption := 'Dalej  â€ş'
  else if CurPageID = wpReady then
  begin
    if not IsExistingInstall then
      WizardForm.NextButton.Caption := 'Zainstaluj teraz'
    else if PreviousVersion = '{#MyAppVersion}' then
      WizardForm.NextButton.Caption := 'Napraw teraz'
    else
      WizardForm.NextButton.Caption := 'Aktualizuj teraz';
  end
  else if CurPageID = wpFinished then
  begin
    WizardForm.NextButton.Caption := 'Gotowe';
    if not IsExistingInstall then
      WizardForm.FinishedHeadingLabel.Caption := 'Aplikacja jest gotowa'
    else if PreviousVersion = '{#MyAppVersion}' then
      WizardForm.FinishedHeadingLabel.Caption := 'Naprawa zakoĹ„czona'
    else
      WizardForm.FinishedHeadingLabel.Caption := 'Aktualizacja zakoĹ„czona';
    WizardForm.FinishedLabel.Caption :=
      '{#MyAppName} {#MyAppVersion} jest gotowy do uruchomienia.';
  end;
end;


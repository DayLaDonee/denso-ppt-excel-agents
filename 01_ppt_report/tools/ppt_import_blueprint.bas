Attribute VB_Name = "DensoBlueprintImporter"
Option Explicit

' =============================================================================
' Module: DensoBlueprintImporter (Tuy chon cho PowerPoint Desktop Windows)
' Muc dich: Doc file 02_Slide_Blueprint.txt (chuan UTF-8) do flow
'           S1-Create-PPT-Draft-Pack tao ra va tu dong sinh slide moi
'           tren template DENSO dang mo (gom Action Title, Bullets,
'           khung ghi chu [VISUAL] va [SPEAKER NOTES]).
'
' Dinh dang dau vao trong 02_Slide_Blueprint.txt:
'   ===SLIDE===
'   TITLE: <Action Title 1 dong>
'   BULLET: <Y chinh 1>
'   BULLET: <Y chinh 2>
'   VISUAL: <Mo ta bieu do / hinh anh can dan>
'   NOTES: <Loi thuyet trinh>
' =============================================================================

Public Sub ImportDensoBlueprint()
    Dim fd As FileDialog
    Dim filePath As String
    Dim rawText As String
    Dim blocks() As String
    Dim i As Long
    Dim createdCount As Long

    On Error GoTo ErrHandler

    If Application.Presentations.Count = 0 Then
        MsgBox "Hay mo truoc file template PowerPoint DENSO (.pptx) roi chay lai macro.", vbExclamation, "DENSO PPT Importer"
        Exit Sub
    End If

    Set fd = Application.FileDialog(msoFileDialogFilePicker)
    With fd
        .Title = "Chon file 02_Slide_Blueprint.txt tu thu muc SharePoint / OneDrive"
        .AllowMultiSelect = False
        .Filters.Clear
        .Filters.Add "Blueprint Text Files", "*.txt"
        If .Show <> -1 Then Exit Sub
        filePath = .SelectedItems(1)
    End With

    rawText = ReadUtf8TextFile(filePath)
    rawText = Replace(rawText, vbCrLf, vbLf)
    rawText = Replace(rawText, vbCr, vbLf)

    blocks = Split(rawText, "===SLIDE===")
    createdCount = 0

    For i = LBound(blocks) To UBound(blocks)
        If Len(Trim(blocks(i))) > 0 Then
            CreateSlideFromBlock ActivePresentation, blocks(i)
            createdCount = createdCount + 1
        End If
    Next i

    MsgBox "Da tao thanh cong " & createdCount & " slide tren template hien tai!", vbInformation, "DENSO PPT Importer"
    Exit Sub

ErrHandler:
    MsgBox "Loi khi nhap Blueprint (Ma " & Err.Number & "): " & Err.Description, vbCritical, "DENSO PPT Importer"
End Sub

Private Sub CreateSlideFromBlock(ByVal pres As Presentation, ByVal blockText As String)
    Dim lines() As String
    Dim lineText As String
    Dim slideTitle As String
    Dim bulletsText As String
    Dim visualText As String
    Dim notesText As String
    Dim idx As Long
    Dim newSlide As Slide
    Dim layoutIdx As Long
    Dim visualBox As Shape

    lines = Split(blockText, vbLf)
    For idx = LBound(lines) To UBound(lines)
        lineText = Trim(lines(idx))
        If Left(lineText, 6) = "TITLE:" Then
            slideTitle = Trim(Mid(lineText, 7))
        ElseIf Left(lineText, 7) = "BULLET:" Then
            If Len(bulletsText) > 0 Then bulletsText = bulletsText & vbCrLf
            bulletsText = bulletsText & Trim(Mid(lineText, 8))
        ElseIf Left(lineText, 7) = "VISUAL:" Then
            If Len(visualText) > 0 Then visualText = visualText & vbCrLf
            visualText = visualText & Trim(Mid(lineText, 8))
        ElseIf Left(lineText, 6) = "NOTES:" Then
            If Len(notesText) > 0 Then notesText = notesText & vbCrLf
            notesText = notesText & Trim(Mid(lineText, 7))
        End If
    Next idx

    ' Dung layout Title and Content (thuong la layout so 2 trong Slide Master)
    layoutIdx = 2
    If pres.SlideMaster.CustomLayouts.Count < 2 Then layoutIdx = 1
    Set newSlide = pres.Slides.AddSlide(pres.Slides.Count + 1, pres.SlideMaster.CustomLayouts(layoutIdx))

    ' Dien Action Title
    If newSlide.Shapes.HasTitle Then
        newSlide.Shapes.Title.TextFrame.TextRange.Text = slideTitle
    End If

    ' Dien danh sach Bullet vao khung noi dung chinh (placeholder thu 2)
    If Len(bulletsText) > 0 And newSlide.Shapes.Placeholders.Count >= 2 Then
        If newSlide.Shapes.Placeholders(2).HasTextFrame Then
            newSlide.Shapes.Placeholders(2).TextFrame.TextRange.Text = bulletsText
        End If
    End If

    ' Tao hop ghi chu [VISUAL] mau xam nhat goc phai duoi (xoa sau khi dan bieu do)
    If Len(visualText) > 0 Then
        Set visualBox = newSlide.Shapes.AddTextbox( _
            Orientation:=msoTextOrientationHorizontal, _
            Left:=pres.PageSetup.SlideWidth * 0.52, _
            Top:=pres.PageSetup.SlideHeight * 0.58, _
            Width:=pres.PageSetup.SlideWidth * 0.43, _
            Height:=pres.PageSetup.SlideHeight * 0.30)
        With visualBox
            .Fill.Solid
            .Fill.ForeColor.RGB = RGB(243, 244, 246)
            .Line.DashStyle = msoLineDash
            .Line.ForeColor.RGB = RGB(156, 163, 175)
            .TextFrame.WordWrap = msoTrue
            .TextFrame.TextRange.Text = "[VISUAL - Dan bieu do/hinh tai day]" & vbCrLf & visualText
            .TextFrame.TextRange.Font.Size = 11
            .TextFrame.TextRange.Font.Color.RGB = RGB(55, 65, 81)
        End With
    End If

    ' Dien Speaker Notes
    If Len(notesText) > 0 Then
        If newSlide.NotesPage.Shapes.Placeholders.Count >= 2 Then
            newSlide.NotesPage.Shapes.Placeholders(2).TextFrame.TextRange.Text = notesText
        End If
    End If
End Sub

Private Function ReadUtf8TextFile(ByVal filePath As String) As String
    Dim stm As Object
    Set stm = CreateObject("ADODB.Stream")
    stm.Type = 2 ' adTypeText
    stm.Charset = "utf-8"
    stm.Open
    stm.LoadFromFile filePath
    ReadUtf8TextFile = stm.ReadText(-1) ' adReadAll
    stm.Close
    Set stm = Nothing
End Function

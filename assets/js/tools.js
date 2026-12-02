/* Tools catalogue: what opens when a card in the "Tools catalogue" section is clicked.
   status: "available" = downloadable (needs file + size), "included" = part of an installer listed above it,
   "soon" = listed as coming soon, "dev" = work in progress (no download). Optional img / imgAlt (one screenshot) or imgs: [{src, alt}, ...] (several),
   shown under the description.
   To release a tool: put its zip in assets/downloads/, set status "available", add file, size, version, req, includes. */
window.TOOLS = {
  navisworks: {
    title: 'Navisworks plugins',
    intro: 'Add-ins for Autodesk Navisworks Manage (Clash Detective), written in C# with AI-assisted development (Claude). All four come in one installer, Faruk BIM Tools.',
    items: [
      {
        name: 'Faruk BIM Tools',
        version: '1.4.2',
        status: 'available',
        desc: 'One installer for the four Navisworks tools below. Setup lists the Navisworks versions found on your PC and installs the tools in Autodesk\'s standard plugin folder; they appear in the Tool Add-ins tab. Upgrading means running the newer setup over the old one, and it can be removed from Windows Settings > Apps. The tools run only on your PC: no internet connection, nothing is sent anywhere.',
        steps: [
          'Close Navisworks and run FarukBIMTools_Setup_v1.4.2.exe (it asks for administrator rights, as it installs for all users of the PC).',
          'Accept the terms of use and tick the Navisworks versions to install for; the versions found on your PC are ticked for you.',
          'Start Navisworks. The tools are in the Tool Add-ins tab (no tab? right-click the ribbon > Show Tabs > Tool Add-ins). Hover over a button to see what it does.',
          'To upgrade, run the newer setup; it replaces the old version. To remove, use Windows Settings > Apps > Faruk BIM Tools > Uninstall; your reports and models are not touched.'
        ],
        req: 'Navisworks Manage 2020 to 2026 (64-bit), Windows 10 or 11, .NET Framework 4.8, administrator rights to install. In Navisworks 2020 to 2022 the report and workbook have no clash pictures (those versions have no API for them). Excel 2016 or newer, Microsoft 365 or Excel Online for the review workbook. Not for Navisworks Simulate or Freedom. The setup is not code-signed, so Windows SmartScreen may ask you to confirm (More info > Run anyway).',
        includes: 'Setup (.exe) with its SHA-256 checksum, README, terms of use and third-party notices',
        file: 'assets/downloads/FarukBIMTools_v1.4.2.zip',
        size: '1.6 MB'
      },
      {
        name: 'Faruk ClashReport 6000inator',
        status: 'included',
        desc: 'Exports Clash Detective results as an HTML report with a picture per clash and/or an Excel workbook (a CSV-only export is still there for very large jobs), organised by clash test and clash group (whose scope). Each clash shows its name, status, distance, location, description, assignee, comments, source files and selection-tree paths, and the Revit Element ID of the instance itself (not the nested-family ID of the standard report), so Select by ID in Revit finds it. Reviewers can work in the report itself: in the HTML they change statuses, clash names and groups and save a reviewed copy; the Excel workbook is made for live review by several people at once on OneDrive, SharePoint or Teams, with editable columns for status, clash name, group, comment, assignee and reviewer, and a live summary by group and status. Reads only, never changes the model.',
        steps: [
          'Click Faruk ClashReport 6000inator in the Tool Add-ins tab.',
          'In the window (first picture below), tick the clash tests and statuses to export; the counts update as you choose.',
          'Choose what to make: the HTML report with pictures, the Excel workbook for live review, both, or neither for a CSV only (much faster for thousands of clashes). Then choose where to save.',
          'Share the HTML report, or put the workbook on OneDrive, SharePoint or Teams so everyone edits it at the same time (second picture). Changed cells turn yellow. Bring the reviewed file back into Navisworks with Clash Review Import.',
          'Very large exports: Navisworks can make about 800 to 900 pictures per session. If the tool shows "PICTURES PAUSED", save, reopen Navisworks and run it again with the same choices and file name; finished pictures are kept.'
        ],
        imgs: [
          { src: 'assets/img/clashreport-2.webp', alt: 'Faruk ClashReport 6000inator export window: clash tests, statuses and the HTML or Excel choice (clash test names blurred)' },
          { src: 'assets/img/clashreport-excel-summary.webp', alt: 'Review workbook in Excel: summary by group (scope) with the number of clashes and their status per group (clash test names blurred)' },
          { src: 'assets/img/clashreport-excel-1.webp', alt: 'Review workbook in Excel: one row per clash with picture and the blue columns reviewers edit: clash name, status, move to group, comment, assigned to and reviewed by (project details blurred)' }
        ]
      },
      {
        name: 'Clash Review Import',
        status: 'included',
        desc: 'Brings a review back into the model: copies the statuses, clash names and groups a reviewer changed in the reviewed HTML report or the review workbook onto the same clashes, and from the workbook also the assignee and each new comment. Only what the reviewer changed is touched; a preview lists every change so you can untick any before applying, Edit > Undo reverses the import, and a log is written next to the file. Clashes are matched by their ID, then by the pair of Revit IDs, then by name, always within the same clash test. Changes the file, so save afterwards to keep it.',
        steps: [
          'Open the NWF the report was made from and click Clash Review Import.',
          'Pick the reviewed HTML (…_reviewed.html) or the review workbook (.xlsx); for a workbook on OneDrive or SharePoint, use the synced copy or download it first.',
          'Check the preview (first picture below), untick anything you don\'t want and click Apply ticked. A summary shows what was changed and where the log is (second picture). Save the NWF to keep the changes.'
        ],
        imgs: [
          { src: 'assets/img/clashreview-import-1.webp', alt: 'Clash Review Import preview: one clash changed by the reviewer, status Reviewed to Resolved, matched by clash ID (file and test names blurred)' },
          { src: 'assets/img/clashreview-import-2.webp', alt: 'Clash Review Import finished: statuses changed 1, nothing renamed, moved or skipped, with the Undo and save reminder (log path blurred)' }
        ]
      },
      {
        name: 'Group Existing Clashes',
        status: 'included',
        desc: 'Parks the clashes that already exist in a model: for every clash test it puts all clashes into one group with the name you type and the status you pick (New, Active, Reviewed, Approved or Resolved), replacing the existing groups. After the next run, only new clashes need review. Changes the file, so save a copy first.',
        steps: [
          'Save a copy of your NWF/NWD, then click Group Existing Clashes in the Tool Add-ins tab.',
          'Type the group name and pick the status for the existing clashes.',
          'Every clash test gets one group with that name and status. Save the file to keep the change.'
        ]
      },
      {
        name: 'Clash Status Export / Import',
        status: 'included',
        desc: 'Carries clash statuses (for example Approved) from one file to another, such as from a client\'s NWD into your new NWF, by matching each clash on its pair of Revit Element IDs. Export writes a .tsv from the source file; Import reads it into your file (same models and tests, tests run) and writes a log next to it.',
        steps: [
          'Open the source file (for example the client\'s NWD) and click Clash Status Export; save the .tsv file.',
          'Open your own file with the same models and the same clash tests, and run the tests.',
          'Click Clash Status Import and pick the .tsv. Matching clashes take the exported status; a log of what was matched is written next to the .tsv. Save the file to keep the change.'
        ]
      }
    ]
  },
  revit: {
    title: 'Revit plugins',
    intro: 'Add-ins for Autodesk Revit, written in C# with AI-assisted development (Claude).',
    items: [
      {
        name: 'Faruk Syncinator 6000',
        version: '1.0.0',
        status: 'available',
        desc: 'One button for Synchronize with Central plus Relinquish All Mine. One click syncs with your current sync settings, then hands back all borrowed elements, worksets and settings, and confirms when both are done. If Revit reports a problem (central not reachable, an element owned by someone else), the error is shown and nothing more is done. Works in workshared project files only.',
        steps: [
          'Close Revit and run FarukSyncinator6000_Setup_v1.0.0.exe (administrator rights), accept the terms and tick your Revit versions. If an older Syncinator is installed, setup offers to remove it first.',
          'Start Revit and choose Always Load if it asks about the unsigned add-in.',
          'Open a workshared project (central or local). On the Faruk Syncinator 6000 ribbon tab, click the button: it syncs with central, relinquishes everything you hold and shows "Sync complete". The button is greyed out in non-workshared files and families.'
        ],
        req: 'Revit 2023, 2024 or 2026 (64-bit), Windows 10 or 11, administrator rights to install. The setup is not code-signed: Windows SmartScreen may ask you to confirm, and Revit asks once about an unsigned add-in (choose Always Load).',
        includes: 'Setup (.exe) with its SHA-256 checksum, README, terms of use and third-party notices',
        file: 'assets/downloads/FarukSyncinator6000_v1.0.0.zip',
        size: '1.6 MB'
      },
      {
        name: 'Faruk Thermal Bridge Checker',
        version: '0.1.0 (beta)',
        status: 'available',
        desc: 'Colours the building envelope in Revit by U-value, so thermal bridges show up in 3D. It finds the outside faces of walls, roofs, floors, exposed structure, doors and windows (also in linked models), and every 0.25 m casts a line inward through each layer until it reaches a conditioned room. From the layer thicknesses and the materials\' thermal conductivity it works out the local U-value, U = 1 / (Rsi + Σ thickness/λ + Rse), and paints it in a 3D view: red and orange are well insulated, blue is a thermal bridge (scale 0.1 to 3.0 W/m²K). At the end it lists the largest bridges and any missing data, and writes a full result file. Your model elements are not changed; it only adds two 3D views and a display style. A design-review aid, not a compliance calculation: the U-values are one-dimensional, point by point, with no 2D or 3D heat flow.',
        steps: [
          'Prepare the model: thermal conductivity on the materials (Manage > Materials > Thermal), rooms in every conditioned space, Function = Exterior on external wall and door types, and a U-value on the door and window types. Materials without data get a rough default by name and are listed at the end.',
          'Close Revit and run FarukThermalBridge_Setup_v0.1.0.exe (administrator rights), accept the terms and tick your Revit versions. Start Revit and choose Always Load if it asks about the unsigned add-in.',
          'On the Faruk Thermal Bridge tab, click Colour Envelope. A whole building can take 10 to 40 minutes; a progress window shows how far it is and has Cancel.',
          'The tool opens the 3D view TB_Thermal_Envelope (shown below). Clear Colours removes the colours. Per-model settings (which links take part, unconditioned rooms, point spacing, the U-value that counts as a bridge) are in a JSON file whose path the tool shows.'
        ],
        imgs: [
          { src: 'assets/img/thermalbridge-1.webp', alt: 'Revit 3D view of a single-storey building coloured by U-value: walls and roof red (well insulated), doors, windows and roof openings blue (thermal bridges), with the colour legend (signage blurred)' }
        ],
        req: 'Revit 2023 to 2026 (64-bit), Windows 10 or 11, administrator rights to install. Beta: tested in Revit 2023; 2024 to 2026 are built from the same code but not yet tested inside Revit. The setup is not code-signed: Windows SmartScreen may ask you to confirm, and Revit asks once about an unsigned add-in (choose Always Load).',
        includes: 'Setup (.exe) with its SHA-256 checksum, README, terms of use and third-party notices',
        file: 'assets/downloads/FarukThermalBridge_v0.1.0.zip',
        size: '1.6 MB'
      },
      {
        name: 'Faruk BIM Tools: BOQ Item (5D)',
        status: 'dev',
        desc: 'Work in progress, about half done; not yet available to download. Links the Revit model to the bill of quantities. It lists the family types in scope with their element count and model BOQ description, and lets you assign each type to a BOQ system from a preset list (loaded from an Excel system list), so an element counts where it belongs in the BOQ, not where Revit puts it: a ceiling bulkhead modelled as a wall, for example, goes to the ceiling system. It then numbers every type as FacilityCode.Discipline.BOQ_Code.Sequence, with the sequence restarting at 01 in each system; a preview shows the new codes in green before anything changes, and types without a system are left as they are. The schedule exports straight from Revit to Excel with a summary and the quantities in each item\'s own unit, for example square metres for tiles and cubic metres for columns, which a single Revit schedule cannot mix.',
        imgs: [
          { src: 'assets/img/boq-item-1.webp', alt: 'BOQ Item window in Revit: facility code and discipline, preset systems per family type, element counts and the new BOQ_Item codes in green (project, family and type names blurred)' }
        ]
      }
    ]
  }
};

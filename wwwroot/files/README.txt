RESUME

Add your actual public resume as resume.pdf in this folder.
In Pages/Index.cshtml, change the existing declaration to:

string? resumePath = "~/files/resume.pdf";

Contact and footer download links then appear. Leave the setting null until
this file exists. No resume is generated or included in this template.
Files in wwwroot are public: remove private identifiers before publishing.

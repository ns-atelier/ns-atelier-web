import importlib.util
import pathlib
import subprocess
import tempfile
import unittest
import zipfile
spec=importlib.util.spec_from_file_location("exportar",pathlib.Path(__file__).with_name("exportar-codigo.py"))
exportar=importlib.util.module_from_spec(spec)
spec.loader.exec_module(exportar)

class ExportTest(unittest.TestCase):
    def test_archivo_solo_codigo_y_ultima_revision(self):
        with tempfile.TemporaryDirectory() as directory:
            repo=pathlib.Path(directory)/"repo";repo.mkdir()
            subprocess.run(["git","init","-q",str(repo)],check=True)
            for name, data in {
                "index.html": b"<h1>prueba</h1>",
                "inv/visor.js": b"const ficticio = true;",
                "assets/styles.css": b"body {}",
                "inv/assets/uploads/cover.js": b"not included",
                "media/audio.mp3": b"fake bytes",
                "assets/photo.webp": b"fake bytes",
                ".env": b"KEY=fake",
                "private/data.js":b"not included",
                "tokens.json":b"{}",
                "README.md":b"# Ficticio"
            }.items():
                p=repo/name;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(data)
            (repo/"linked.js").symlink_to("index.html")
            subprocess.run(["git","-C",str(repo),"add","."],check=True)
            subprocess.run(["git","-C",str(repo),"-c","user.email=fixture@example.invalid","-c","user.name=Fixture","commit","-qm","fixture"],check=True)
            (repo/"index.html").write_text("uncommitted")
            (repo/"untracked.js").write_text("untracked")
            output=pathlib.Path(directory)/"export.zip"
            n,_=exportar.export(repo,output)
            self.assertEqual(n,4)
            with zipfile.ZipFile(output) as z:
                self.assertEqual(set(z.namelist()),{"index.html","inv/visor.js","assets/styles.css","README.md","NYS-EXPORT-INFO.txt"})
                self.assertEqual(z.read("index.html"),b"<h1>prueba</h1>")
    def test_reglas(self):
        for name in ["foo.mp4","foo.mp3","foo.webp","uploaded.zip","inv/assets/uploads/demo.html",".github/workflows/deploy.yml","secret.js","config/password.js","data.json","../foo.js"]:
            self.assertFalse(exportar.allowed(name),name)
        for name in ["index.html","inv/visor.js","assets/styles.css","package.json","README.md"]:
            self.assertTrue(exportar.allowed(name),name)
if __name__=="__main__":
    unittest.main()

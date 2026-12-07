import { Make }  from "@nethreed/make"

Make.commands({
   // `usage` is built in automatically; add project-specific commands below
   setup: {
      info: "configure project default preset into build",
      run() { Make.exec( "cmake", ["--preset", "default"] ); }
   },
   build: {
      info: "generates project default preset into build",
      run() { Make.exec( "cmake", ["--build", "--preset", "default"] ); }
   },
   debug: {
      info: "configure and generate debug into temp",
      run() {
         Make.exec( "cmake", ["--preset", "debug"] );
         Make.exec( "cmake", ["--build", "--preset", "debug"] );
      }
   },
   flash: {
      info: "configure and generate release into temp",
      run() {
         Make.exec( "cmake", ["--preset", "flash"] );
         Make.exec( "cmake", ["--build", "--preset", "flash"] );
      }
   },
   presets: {
      info: "copy user presets example if not exists",
      run() {
         Make.exec( "cp", ["-n", "CMakeUserPresets.example.json", "CMakeUserPresets.json"], [] );
      }
   },
   local: {
      run() {
         // NOTE: expect to pass an extra argument as preset name
         //\ `$ node --run local -- [preset name]`
         Make.exec( "cmake", ["--preset"] );
         Make.exec( "cmake", ["--build", "--preset"] );
      }
   },
   clean: {
      info: "remove force recursive build directory",
      run() { Make.rm_fr( "./build" ); }
   },
   "wipe-tmp": {
      info: "remove force recursive temp presets_ folder",
      run() { Make.rm_fr( "./temp/presets_" ); }
   },
});

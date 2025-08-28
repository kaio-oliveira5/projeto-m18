module.exports = function(grunt) {
  grunt.initConfig({
    pkg: grunt.file.readJSON('package.json'),

    // Compilar LESS → CSS
    less: {
      development: {
        files: {
          "dist/styles/main.css": "dev/styles/main.less"
        }
      }
    },

    // Minificar JS
    uglify: {
      my_target: {
        files: {
          'dist/scripts/main.min.js': ['dev/scripts/main.js']
        }
      }
    },

    // Copiar HTML para dist
    copy: {
      main: {
        options: {
          process: function (content/*, srcpath*/) {
            return content.replace(/\.\.\/dist\//g, '');
          }
        },
        files: [
          {expand: true, cwd: 'dev/', src: ['index.html'], dest: 'dist/'}
        ]
      }
    }
  });

  // Plugins necessários
  grunt.loadNpmTasks('grunt-contrib-less');
  grunt.loadNpmTasks('grunt-contrib-uglify');
  grunt.loadNpmTasks('grunt-contrib-copy');

  // Tarefa padrão
  grunt.registerTask('default', ['less', 'uglify', 'copy']);
};
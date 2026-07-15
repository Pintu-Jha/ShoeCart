require 'xcodeproj'
project_path = 'ios/ShoeCart.xcodeproj'
project = Xcodeproj::Project.open(project_path)

project.targets.each do |target|
  target.resources_build_phase.files.to_a.each do |file|
    if file.file_ref && file.file_ref.path && file.file_ref.path.end_with?('.ttf')
      puts "Removing #{file.file_ref.path} from Copy Bundle Resources"
      file.remove_from_project
    end
  end
end

project.save

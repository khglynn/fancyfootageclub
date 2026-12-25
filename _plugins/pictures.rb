# The build stops if a loop has no small picture, so a page of blanks can't happen quietly again.
Jekyll::Hooks.register :site, :post_read do |site|
  missing = site.posts.docs.map { |post| "#{post.date.strftime('%Y-%m-%d')}-#{post.data['loop']}" }
                .reject { |name| File.exist?(File.join(site.source, "assets/img/small/#{name}.jpg")) }
  abort "No small picture in assets/img/small for: #{missing.join(', ')}" if missing.any?
end

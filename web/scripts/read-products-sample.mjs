import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://keggeexvtlnonxbzdeiu.supabase.co'
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtlZ2dlZXh2dGxub254YnpkZWl1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2MTIxMTAsImV4cCI6MjA5NjE4ODExMH0.8dRz9sQXsdNlzHTf9l3jTkXrggi1yNIqnTVY9Hmfe50'

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)

async function main() {
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .limit(5)

  if (error) {
    console.error('Error:', error)
  } else {
    console.log(JSON.stringify(data, null, 2))
  }
}

main().catch(console.error)

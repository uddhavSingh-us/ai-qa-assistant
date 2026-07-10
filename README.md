index.ts
     │
     ▼
process(
   inputPath,
   outputPath,
   generator
)

     │
     ▼

readRequirement(inputPath)

     │
     ▼

generator.generate(requirement)

     │
     ▼

saveOutput(outputPath, result)
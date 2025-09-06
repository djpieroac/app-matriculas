/*
  Warnings:

  - You are about to drop the `person` table. If the table is not empty, all the data it contains will be lost.

*/
BEGIN TRY

BEGIN TRAN;

-- DropTable
DROP TABLE [dbo].[person];

-- CreateTable
CREATE TABLE [dbo].[Apoderado] (
    [id_apoderado] INT NOT NULL IDENTITY(1,1),
    [nombres] NVARCHAR(1000) NOT NULL,
    [apellidos] NVARCHAR(1000) NOT NULL,
    [dni] NVARCHAR(1000) NOT NULL,
    [parentesco] NVARCHAR(1000) NOT NULL,
    [telefono] NVARCHAR(1000) NOT NULL,
    [correo] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Apoderado_pkey] PRIMARY KEY CLUSTERED ([id_apoderado]),
    CONSTRAINT [Apoderado_dni_key] UNIQUE NONCLUSTERED ([dni])
);

-- CreateTable
CREATE TABLE [dbo].[Alumno] (
    [id_alumno] INT NOT NULL IDENTITY(1,1),
    [nombres] NVARCHAR(1000) NOT NULL,
    [apellidos] NVARCHAR(1000) NOT NULL,
    [dni] NVARCHAR(1000) NOT NULL,
    [fecha_nacimiento] DATETIME2 NOT NULL,
    [direccion] NVARCHAR(1000) NOT NULL,
    [sexo] NVARCHAR(1000) NOT NULL,
    [telefono] NVARCHAR(1000) NOT NULL,
    [correo] NVARCHAR(1000) NOT NULL,
    [id_apoderado] INT NOT NULL,
    CONSTRAINT [Alumno_pkey] PRIMARY KEY CLUSTERED ([id_alumno]),
    CONSTRAINT [Alumno_dni_key] UNIQUE NONCLUSTERED ([dni])
);

-- CreateTable
CREATE TABLE [dbo].[DocumentoAlumno] (
    [id_documento] INT NOT NULL IDENTITY(1,1),
    [id_alumno] INT NOT NULL,
    [tipo] NVARCHAR(1000) NOT NULL,
    [archivo_url] NVARCHAR(1000) NOT NULL,
    [estado] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [DocumentoAlumno_pkey] PRIMARY KEY CLUSTERED ([id_documento])
);

-- CreateTable
CREATE TABLE [dbo].[PeriodoLectivo] (
    [id_periodo] INT NOT NULL IDENTITY(1,1),
    [anio] INT NOT NULL,
    [fecha_inicio] DATETIME2 NOT NULL,
    [fecha_fin] DATETIME2 NOT NULL,
    [estado] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [PeriodoLectivo_pkey] PRIMARY KEY CLUSTERED ([id_periodo])
);

-- CreateTable
CREATE TABLE [dbo].[Grado] (
    [id_grado] INT NOT NULL IDENTITY(1,1),
    [nombre] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Grado_pkey] PRIMARY KEY CLUSTERED ([id_grado])
);

-- CreateTable
CREATE TABLE [dbo].[Seccion] (
    [id_seccion] INT NOT NULL IDENTITY(1,1),
    [nombre] NVARCHAR(1000) NOT NULL,
    [turno] NVARCHAR(1000) NOT NULL,
    [id_grado] INT NOT NULL,
    CONSTRAINT [Seccion_pkey] PRIMARY KEY CLUSTERED ([id_seccion])
);

-- CreateTable
CREATE TABLE [dbo].[Matricula] (
    [id_matricula] INT NOT NULL IDENTITY(1,1),
    [id_alumno] INT NOT NULL,
    [id_periodo] INT NOT NULL,
    [id_seccion] INT NOT NULL,
    [fecha_matricula] DATETIME2 NOT NULL,
    [estado] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Matricula_pkey] PRIMARY KEY CLUSTERED ([id_matricula])
);

-- CreateTable
CREATE TABLE [dbo].[Pago] (
    [id_pago] INT NOT NULL IDENTITY(1,1),
    [id_matricula] INT NOT NULL,
    [fecha_pago] DATETIME2 NOT NULL,
    [monto] FLOAT(53) NOT NULL,
    [tipo_pago] NVARCHAR(1000) NOT NULL,
    [medio_pago] NVARCHAR(1000) NOT NULL,
    [estado_pago] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Pago_pkey] PRIMARY KEY CLUSTERED ([id_pago])
);

-- CreateTable
CREATE TABLE [dbo].[Curso] (
    [id_curso] INT NOT NULL IDENTITY(1,1),
    [nombre] NVARCHAR(1000) NOT NULL,
    [area] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Curso_pkey] PRIMARY KEY CLUSTERED ([id_curso])
);

-- CreateTable
CREATE TABLE [dbo].[Profesor] (
    [id_profesor] INT NOT NULL IDENTITY(1,1),
    [nombres] NVARCHAR(1000) NOT NULL,
    [apellidos] NVARCHAR(1000) NOT NULL,
    [dni] NVARCHAR(1000) NOT NULL,
    [correo] NVARCHAR(1000) NOT NULL,
    [telefono] NVARCHAR(1000) NOT NULL,
    CONSTRAINT [Profesor_pkey] PRIMARY KEY CLUSTERED ([id_profesor]),
    CONSTRAINT [Profesor_dni_key] UNIQUE NONCLUSTERED ([dni])
);

-- CreateTable
CREATE TABLE [dbo].[CursoSeccion] (
    [id_curso_seccion] INT NOT NULL IDENTITY(1,1),
    [id_curso] INT NOT NULL,
    [id_seccion] INT NOT NULL,
    [id_profesor] INT NOT NULL,
    CONSTRAINT [CursoSeccion_pkey] PRIMARY KEY CLUSTERED ([id_curso_seccion])
);

-- CreateTable
CREATE TABLE [dbo].[AlumnoCurso] (
    [id_alumno_curso] INT NOT NULL IDENTITY(1,1),
    [id_matricula] INT NOT NULL,
    [id_curso_seccion] INT NOT NULL,
    [nota_final] FLOAT(53),
    CONSTRAINT [AlumnoCurso_pkey] PRIMARY KEY CLUSTERED ([id_alumno_curso])
);

-- AddForeignKey
ALTER TABLE [dbo].[Alumno] ADD CONSTRAINT [Alumno_id_apoderado_fkey] FOREIGN KEY ([id_apoderado]) REFERENCES [dbo].[Apoderado]([id_apoderado]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[DocumentoAlumno] ADD CONSTRAINT [DocumentoAlumno_id_alumno_fkey] FOREIGN KEY ([id_alumno]) REFERENCES [dbo].[Alumno]([id_alumno]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Seccion] ADD CONSTRAINT [Seccion_id_grado_fkey] FOREIGN KEY ([id_grado]) REFERENCES [dbo].[Grado]([id_grado]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Matricula] ADD CONSTRAINT [Matricula_id_alumno_fkey] FOREIGN KEY ([id_alumno]) REFERENCES [dbo].[Alumno]([id_alumno]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Matricula] ADD CONSTRAINT [Matricula_id_periodo_fkey] FOREIGN KEY ([id_periodo]) REFERENCES [dbo].[PeriodoLectivo]([id_periodo]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Matricula] ADD CONSTRAINT [Matricula_id_seccion_fkey] FOREIGN KEY ([id_seccion]) REFERENCES [dbo].[Seccion]([id_seccion]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[Pago] ADD CONSTRAINT [Pago_id_matricula_fkey] FOREIGN KEY ([id_matricula]) REFERENCES [dbo].[Matricula]([id_matricula]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[CursoSeccion] ADD CONSTRAINT [CursoSeccion_id_curso_fkey] FOREIGN KEY ([id_curso]) REFERENCES [dbo].[Curso]([id_curso]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[CursoSeccion] ADD CONSTRAINT [CursoSeccion_id_seccion_fkey] FOREIGN KEY ([id_seccion]) REFERENCES [dbo].[Seccion]([id_seccion]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[CursoSeccion] ADD CONSTRAINT [CursoSeccion_id_profesor_fkey] FOREIGN KEY ([id_profesor]) REFERENCES [dbo].[Profesor]([id_profesor]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[AlumnoCurso] ADD CONSTRAINT [AlumnoCurso_id_matricula_fkey] FOREIGN KEY ([id_matricula]) REFERENCES [dbo].[Matricula]([id_matricula]) ON DELETE NO ACTION ON UPDATE NO ACTION;

-- AddForeignKey
ALTER TABLE [dbo].[AlumnoCurso] ADD CONSTRAINT [AlumnoCurso_id_curso_seccion_fkey] FOREIGN KEY ([id_curso_seccion]) REFERENCES [dbo].[CursoSeccion]([id_curso_seccion]) ON DELETE NO ACTION ON UPDATE NO ACTION;

COMMIT TRAN;

END TRY
BEGIN CATCH

IF @@TRANCOUNT > 0
BEGIN
    ROLLBACK TRAN;
END;
THROW

END CATCH

using System.Text;
using Hrms1.Hrms1_Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Mvc.Razor;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileProviders;
using Microsoft.IdentityModel.Tokens;
using Rotativa.AspNetCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddRazorPages();
builder.Services.AddControllers();

var projectDirectory = builder.Environment.ContentRootPath;
builder.Environment.WebRootPath = Path.Combine(projectDirectory, "core-modules");
builder.Services.Configure<Microsoft.AspNetCore.Http.Json.JsonOptions>(options =>
{
    options.SerializerOptions.PropertyNamingPolicy = null;
});
builder.Services.Configure<RazorViewEngineOptions>(options =>
{
    var previous = options.ViewLocationFormats.ToList();
    options.ViewLocationFormats.Clear();
    options.ViewLocationFormats.Add("/Views/{1}/{0}" + RazorViewEngine.ViewExtension);
    options.ViewLocationFormats.Add("/Views/Templates/{0}" + RazorViewEngine.ViewExtension);

    foreach (var format in previous)
    {
        options.ViewLocationFormats.Add(format);
    }
});




builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAnyOrigin", builder =>
    {
        builder.AllowAnyOrigin()
               .AllowAnyHeader()
               .AllowAnyMethod();
    });
});



builder.Services.AddDbContext<HrmsContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Hrms")), ServiceLifetime.Scoped); // dbcontext


builder.Services.AddAuthorization();
// var jwtSettings = builder.Configuration.GetSection("Jwt").Get<JwtSettings>();
// if (jwtSettings != null && !string.IsNullOrEmpty(jwtSettings.Key))
// {
//     builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
//     .AddJwtBearer(options =>
//     {
//         options.TokenValidationParameters = new TokenValidationParameters
//         {
//             ValidateIssuer = true,
//             ValidateAudience = true,
//             ValidateLifetime = true,
//             ValidateIssuerSigningKey = true,
//             ValidIssuer = jwtSettings.Issuer,
//             ValidAudience = jwtSettings.Audience,
//             IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSettings.Key)),
//         };
//     });
// }
// else
// {
//     throw new InvalidOperationException("JWT settings are not configured properly.");
// }
var app = builder.Build();
// var env = app.Services.GetRequiredService<IWebHostEnvironment>();
// RotativaConfiguration.Setup(env.WebRootPath, "Rotativa");

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();
app.UseCors("AllowAnyOrigin");
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.UseStaticFiles(new StaticFileOptions
{
    FileProvider = new PhysicalFileProvider(Directory.GetCurrentDirectory()), // Serve files from the current directory
    OnPrepareResponse = ctx =>
    {
        var filePath = ctx.File.PhysicalPath;
        if (filePath != null && (filePath.EndsWith(".config") || filePath.EndsWith(".json")))
        {
            ctx.Context.Response.StatusCode = 403; // Forbidden
            ctx.Context.Response.Body = Stream.Null; // Block the response
        }
    }
});
app.MapGet("/", async (HttpContext context) =>
{
    context.Response.ContentType = "text/html";

    var filePath = Path.Combine(Directory.GetCurrentDirectory(), "Views/wwwroot", "welcome.html");
    var htmlContent = await File.ReadAllTextAsync(filePath);
    await context.Response.WriteAsync(htmlContent);
});

// Corporate Enpoint
app.MapPost("/Corporate_Insert", new CorporateService().Insert);
app.MapPost("/Corporate_Update", new CorporateService().Update);
app.MapPost("/Corporate_GetAll", new CorporateService().GetAll);

//Corporate Multiple Insert and Update
app.MapPost("/Corporate_InsertMultiple", new CorporateService().InsertMultiple);
app.MapPost("/Corporate_UpdateMultiple", new CorporateService().UpdateMultiple);

//Corporate and Employee Get, Insert Method using Stored Procedure
app.MapPost("/Corporate_GetAll_Entrysheet", new GetCorporateService().GetAll_Entrysheet);
app.MapPost("/Corporate_InsertCorporateSp", new GetCorporateService().InsertCorporateSp);
app.MapPost("/Corporate_UpdateCorporateSp", new GetCorporateService().UpdateCorporateSp);

app.MapPost("/Employee_GetAll_Entrysheet", new GetEmployeeService().GetAll_Entrysheet);


//Branch Endpoint
app.MapPost("/Branch_Insert", new BranchService().Insert);
app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/Branch_GetAll", new BranchService().GetAll);

//Branch Multiple Insert and Update
app.MapPost("/Branch_InsertMultiple", new BranchService().InsertMultiple);
app.MapPost("/Branch_UpdateMultiple", new BranchService().UpdateMultiple);

//Department Endpoint
app.MapPost("/Department_Insert", new DepartmentService().Insert);
// app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/Department_GetAll", new DepartmentService().GetAll);

//SubDepartment Endpoint
app.MapPost("/SubDepartment_Insert", new SubDepartmentService().Insert);
// app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/SubDepartment_GetAll", new SubDepartmentService().GetAll);

//Designation Endpoint
app.MapPost("/Designation_Insert", new DesignationService().Insert);
// app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/Designation_GetAll", new DesignationService().GetAll);

//Position Endpoint
app.MapPost("/Position_Insert", new PositionService().Insert);
// app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/Position_GetAll", new PositionService().GetAll);

//Employee Basic Endpoint
app.MapPost("/Employees_Insert", new EmployeeBasicService().Insert);
// app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/Employees_GetAll", new EmployeeBasicService().GetAll);

//Employee Personal Endpoint
app.MapPost("/Personal_Insert", new EmployeePersonalService().Insert);
// app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/Personal_GetAll", new EmployeePersonalService().GetAll);


//Account Endpoint
app.MapPost("/Account_Insert", new AccountService().Insert);
// app.MapPost("/Branch_Update", new BranchService().Update);
app.MapPost("/Account_GetAll", new AccountService().GetAll);

app.Run();



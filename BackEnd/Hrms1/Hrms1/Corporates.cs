using System.Text.Json;
using Helper.AspNetCore.CRUD;
using Hrms1.Hrms1_Models;

using Microsoft.EntityFrameworkCore;



public class CorporateService
{
    
    // Get All or Single Corporate
    public async Task GetAll(HttpContext httpContext, HrmsContext HrmsContext)
    {
        var Response = new JsonStructure();

        try
        {
            var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
            var jsonData = JsonDocument.Parse(requestBody);

            if (jsonData.RootElement.TryGetProperty("CorId", out JsonElement CorIdElement) &&
                CorIdElement.TryGetInt32(out int CorId))
            {
                if (CorId == 0)
                {
                    Response.Result = true;
                    Response.Message = "Corporate data retrieved successfully";
                    Response.Data = new
                    {
                        V_CorporateView = (await new CRUD().ReadWithInclude<Corporate>(HrmsContext, "Branches","Departments","SubDepartments","Designations","Positions","EmployeeBasics"))
                        .OrderByDescending(x => x.CorName)
                        .ToList()
                    };
                    httpContext.Response.StatusCode = 200;
                }
                else
                {
                    var corpObj = await HrmsContext.Corporates
                        .Include(c => c.Branches)
                        .Include(d => d.Departments)
                        .Include(s => s.SubDepartments)
                        .Include(e => e.Designations)
                        .Include(p => p.Positions)
                        .Include(f => f.EmployeeBasics)
                        .SingleOrDefaultAsync(c => c.CorId == CorId);

                    if (corpObj != null)
                    {
                        Response.Result = true;
                        Response.Message = "Corporate record retrieved successfully";
                        Response.Data = new { V_CorporateView = corpObj };
                        httpContext.Response.StatusCode = 200;
                    }
                    else
                    {
                        Response.Result = false;
                        Response.Message = "Corporate record not found";
                        httpContext.Response.StatusCode = 404;
                    }
                }
            }   
            else
            {
                Response.Result = false;
                Response.Message = "Invalid or missing Corporate Id";
                httpContext.Response.StatusCode = 400;
            }

            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Corporate data retrieval unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // Insert new Corporate
    public async Task Insert(HttpContext httpContext, HrmsContext HrmsContext, Corporate corporate)
    {
        var Response = new JsonStructure();
        try
        {
            var exists = await HrmsContext.Corporates
                .AnyAsync(c => c.CorName == corporate.CorName);

            if (exists)
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Corporate data already exists.";
                Response.Data = new { corporate };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            await new CRUD().Create<Corporate>(HrmsContext, httpContext, corporate);
            Response.Result = true;
            Response.Message = "Corporate data inserted successfully";
            Response.Data = new { corporate };
            httpContext.Response.StatusCode = 201;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Corporate data insert unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    public async Task InsertMultiple(HttpContext httpContext, HrmsContext HrmsContext)
    {
        var Response = new JsonStructure();
        try
        {
            var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
            var corporates = JsonSerializer.Deserialize<List<Corporate>>(requestBody);

            if (corporates == null || corporates.Count == 0)
            {
                Response.Result = false;
                Response.Message = "No corporate data provided.";
                httpContext.Response.StatusCode = 400;
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;

            }
            var exists = await HrmsContext.Corporates
                .Where(c => corporates.Select(x => x.CorName).Contains(c.CorName))
                .Select(c => c.CorName)
                .ToListAsync();

            if (exists.Any())
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Corporate data already exists.";
                // Response.Data = new { corporate };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            await new CRUD().CreateMultiple<Corporate>(HrmsContext, httpContext, corporates);
            Response.Result = true;
            Response.Message = "Corporate data inserted successfully";
            // Response.Data = new { corporate };
            httpContext.Response.StatusCode = 201;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Corporate data insert unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // Update existing Corporate
    public async Task Update(HttpContext httpContext, HrmsContext HrmsContext, Corporate corporate)
    {
        var Response = new JsonStructure();
        try
        {
            var exists = await HrmsContext.Corporates
                .AnyAsync(c => c.CorName == corporate.CorName && c.CorId != corporate.CorId);

            if (exists) 
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Corporate name already exists.";
                Response.Data = new { corporate };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            await new CRUD().Update<Corporate>(HrmsContext, httpContext, corporate);
            Response.Result = true;
            Response.Message = "Corporate data updated successfully";
            Response.Data = new { corporate };
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Corporate data update unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }
   

    public async Task UpdateMultiple(HttpContext httpContext, HrmsContext HrmsContext)
{
    var Response = new JsonStructure();
    try
    {
        // 🔹 Step 1: Read JSON request body
        var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
        var corporates = JsonSerializer.Deserialize<List<Corporate>>(requestBody);

        if (corporates == null || corporates.Count == 0)
        {
            Response.Result = false;
            Response.Message = "No corporate data provided.";
            httpContext.Response.StatusCode = 400;
            await httpContext.Response.WriteAsJsonAsync(Response);
            return;
        }

        // 🔹 Step 2: Validate duplicate names (excluding same CorId)
        var corporateNames = corporates.Select(c => c.CorName).ToList();
        var existing = await HrmsContext.Corporates
            .Where(c => corporateNames.Contains(c.CorName))
            .Select(c => new { c.CorId, c.CorName })
            .ToListAsync();

        var duplicate = existing
            .FirstOrDefault(e => corporates.Any(x => x.CorName == e.CorName && x.CorId != e.CorId));

        if (duplicate != null)
        {
            Response.Result = false;
            Response.ErrorCode = "DuplicateEntry";
            Response.Message = $"Corporate name '{duplicate.CorName}' already exists.";
            httpContext.Response.StatusCode = 409;
            await httpContext.Response.WriteAsJsonAsync(Response);
            return;
        }

        // 🔹 Step 3: Perform batch update using CRUD helper
        await new CRUD().UpdateMultiple<Corporate>(HrmsContext, httpContext, corporates);

        // 🔹 Step 4: Return success response
        Response.Result = true;
        Response.Message = "Multiple Corporate data updated successfully.";
        Response.Data = new { Count = corporates.Count };
        httpContext.Response.StatusCode = 200;
        await httpContext.Response.WriteAsJsonAsync(Response);
    }
    catch (Exception ex)
    {
        // 🔹 Step 5: Handle errors gracefully
        Response.Result = false;
        Response.Message = "Multiple Corporate data update unsuccessful.";
        Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
        httpContext.Response.StatusCode = 500;
        await httpContext.Response.WriteAsJsonAsync(Response);
    }
}




}

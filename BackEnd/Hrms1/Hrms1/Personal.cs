using System.Text.Json;
using Hrms1.Hrms1_Models;
using Helper.AspNetCore.CRUD;
using Microsoft.EntityFrameworkCore;
using Helper.AspNetCore.Db.Instance;

public class EmployeePersonalService
{
    // Get All or Single Branch
    public async Task GetAll(HttpContext httpContext, HrmsContext HrmsContext)
    {
        var Response = new JsonStructure();

        try
        {
            var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
            var jsonData = JsonDocument.Parse(requestBody);

            if (jsonData.RootElement.TryGetProperty("Per_Id", out JsonElement Per_IdElement) &&
                Per_IdElement.TryGetInt32(out int Per_Id))
            {
                if (Per_Id == 0)
                {
                    Response.Result = true;
                    Response.Message = "Employee Personal data retrieved successfully";
                    Response.Data = new
                    {
                        V_PersonalView = (await new CRUD().Read<EmployeePersonal>(HrmsContext))
                        // .OrderByDescending(x => x.EmpId)
                        .ToList()
                    };
                    httpContext.Response.StatusCode = 200;
                }
                else    
                {
                    var employeePersonalObj = await HrmsContext.EmployeePersonals
                        // .Include(b => b.Cor)
                        // .Include(c => c.Branch)
                        // .Include(d => d.Dept)
                        // .Include(s => s.Subdep)
                        // .Include(e =>e.Des)
                        // .Include(f =>f.Pos)
                        .Include(g =>g.Emp)
                        .SingleOrDefaultAsync(h => h.PerId == Per_Id);

                    if (employeePersonalObj != null)
                    {
                        Response.Result = true;
                        Response.Message = "Employee Personal record retrieved successfully";
                        Response.Data = new { V_PersonalView = employeePersonalObj };
                        httpContext.Response.StatusCode = 200;
                    }
                    else
                    {
                        Response.Result = false;
                        Response.Message = "Employee Personal record not found";
                        httpContext.Response.StatusCode = 404;
                    }
                }
            }
            else
            {
                Response.Result = false;
                Response.Message = "Invalid or missing Personal Id";
                httpContext.Response.StatusCode = 400;
            }

            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Employee Personal data retrieval unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // Insert new Branch
    public async Task Insert(HttpContext httpContext, HrmsContext HrmsContext, EmployeePersonal employeepersonal)
    {
        var Response = new JsonStructure();
        try
        {
            var exists = await HrmsContext.EmployeePersonals
                .AnyAsync(e => e.AadharNo == employeepersonal.AadharNo && e.PerId == employeepersonal.PerId);

            if (exists)
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Employee Personal data already exists.";
                Response.Data = new { employeepersonal };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            await new CRUD().Create<EmployeePersonal>(HrmsContext, httpContext, employeepersonal);
            Response.Result = true;
            Response.Message = "Employee Personal data inserted successfully";
            Response.Data = new { employeepersonal };
            httpContext.Response.StatusCode = 201;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Employee Personal data insert unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // public async Task InsertMultiple(HttpContext httpContext, HrmsContext HrmsContext)
    // {
    //     var Response = new JsonStructure();
    //     try
    //     {
    //         var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();

    //         // Step 2: Deserialize the JSON array to a list of Corporate objects
    //         var corpRequests = JsonSerializer.Deserialize<List<Branch>>(requestBody,
    //         new JsonSerializerOptions { PropertyNameCaseInsensitive = true });

    //         if (corpRequests == null || !corpRequests.Any())
    //         {
    //             Response.Result = false;
    //             Response.Message = "No Branch data provided.";
    //             httpContext.Response.StatusCode = 400;
    //             await httpContext.Response.WriteAsJsonAsync(Response);
    //             return;
    //         }

    //         int totalInserted = 0;
    //         List<string> duplicateBranches = new();
    //         foreach (var CorpData in corpRequests)
    //         {
    //             var corporate = await HrmsContext.Corporates.Include(c => c.Branches)
    //             .FirstOrDefaultAsync(c => c.CorId == CorpData.CorId);

    //             if (corporate == null)
    //                 continue;
    //             foreach (var branch in corpRequests)
    //             {
    //                 bool exists = await HrmsContext.Branches
    //                 .AnyAsync(b => b.CorId == CorpData.CorId && b.Location == branch.Location);

    //                 if (exists)
    //                 {
    //                     duplicateBranches.Add(branch.Location);
    //                     continue;
    //                 }

    //                 branch.CorId = CorpData.CorId; // ensure FK is set
    //                 HrmsContext.Branches.Add(branch);
    //                 totalInserted++;
    //             }
    //         }

    //         await HrmsContext.SaveChangesAsync();

    //         Response.Result = true;
    //         Response.Message = totalInserted > 0
    //             ? $"Inserted {totalInserted} new branch(es)."
    //             : "No new branches inserted.";

    //         if (duplicateBranches.Any())
    //             Response.Message += $" Skipped duplicates: {string.Join(", ", duplicateBranches)}.";

    //         Response.Data = new { InsertedCount = totalInserted, Skipped = duplicateBranches };
    //         httpContext.Response.StatusCode = 201;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    //     catch (Exception ex)
    //     {
    //         Response.Result = false;
    //         Response.Message = "Branch data insert unsuccessful.";
    //         Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
    //         httpContext.Response.StatusCode = 500;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    // }

    // // Update existing Branch
    // public async Task Update(HttpContext httpContext, HrmsContext HrmsContext, Branch branch)
    // {
    //     var Response = new JsonStructure();
    //     try
    //     {
    //         var exists = await HrmsContext.Branches
    //             .AnyAsync(b => b.Location == branch.Location && b.CorId == branch.CorId && b.BranchId != branch.BranchId);

    //         if (exists)
    //         {
    //             Response.Result = false;
    //             Response.ErrorCode = "DuplicateEntry";
    //             Response.Message = "Branch already exists for this Corporate.";
    //             Response.Data = new { branch };
    //             await httpContext.Response.WriteAsJsonAsync(Response);
    //             return;
    //         }

    //         await new CRUD().Update<Branch>(HrmsContext, httpContext, branch);
    //         Response.Result = true;
    //         Response.Message = "Branch data updated successfully";
    //         Response.Data = new { branch };
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    //     catch (Exception ex)
    //     {
    //         Response.Result = false;
    //         Response.Message = "Branch data update unsuccessful";
    //         Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
    //         httpContext.Response.StatusCode = 500;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    // }

    // public async Task UpdateMultiple(HttpContext httpContext, HrmsContext HrmsContext)
    // {
    //     var Response = new JsonStructure();
    //     try
    //     {
    //         // 🔹 Step 1: Read JSON request body
    //         var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();

    //         // 🔹 Step 2: Deserialize JSON into list of Branch objects
    //         var branches = JsonSerializer.Deserialize<List<Branch>>(requestBody,
    //             new JsonSerializerOptions { PropertyNameCaseInsensitive = true });

    //         if (branches == null || !branches.Any())
    //         {
    //             Response.Result = false;
    //             Response.Message = "No branch data provided.";
    //             httpContext.Response.StatusCode = 400;
    //             await httpContext.Response.WriteAsJsonAsync(Response);
    //             return;
    //         }

    //         int totalUpdated = 0;
    //         List<string> skippedBranches = new();

    //         // 🔹 Step 3: Loop through each branch and update
    //         foreach (var branch in branches)
    //         {
    //             var existingBranch = await HrmsContext.Branches
    //                 .FirstOrDefaultAsync(b => b.BranchId == branch.BranchId);

    //             if (existingBranch == null)
    //             {
    //                 skippedBranches.Add($"BranchId {branch.BranchId} not found");
    //                 continue;
    //             }

    //             // 🔸 Step 4: Check for duplicate location within same corporate
    //             bool duplicateExists = await HrmsContext.Branches.AnyAsync(b =>
    //                 b.CorId == branch.CorId &&
    //                 b.Location == branch.Location &&
    //                 b.BranchId != branch.BranchId);

    //             if (duplicateExists)
    //             {
    //                 skippedBranches.Add(branch.Location);
    //                 continue;
    //             }

    //             // 🔸 Step 5: Update fields
    //             existingBranch.Location = branch.Location;
    //             existingBranch.Contact = branch.Contact;
    //             existingBranch.CorId = branch.CorId;

    //             totalUpdated++;
    //         }

    //         // 🔹 Step 6: Save all changes together
    //         await HrmsContext.SaveChangesAsync();

    //         Response.Result = true;
    //         Response.Message = totalUpdated > 0
    //             ? $"Updated {totalUpdated} branch(es) successfully."
    //             : "No branches updated.";

    //         if (skippedBranches.Any())
    //             Response.Message += $" Skipped: {string.Join(", ", skippedBranches)}.";

    //         Response.Data = new
    //         {
    //             UpdatedCount = totalUpdated,
    //             Skipped = skippedBranches
    //         };

    //         httpContext.Response.StatusCode = 200;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    //     catch (Exception ex)
    //     {
    //         Response.Result = false;
    //         Response.Message = "Branch data update unsuccessful.";
    //         Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
    //         httpContext.Response.StatusCode = 500;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    // }



}

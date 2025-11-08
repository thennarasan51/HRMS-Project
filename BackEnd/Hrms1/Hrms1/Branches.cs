using System.Text.Json;
using Hrms1.Hrms1_Models;
using Helper.AspNetCore.CRUD;
using Microsoft.EntityFrameworkCore;
using Helper.AspNetCore.Db.Instance;

public class BranchService
{
    // Get All or Single Branch
    public async Task GetAll(HttpContext httpContext, HrmsContext HrmsContext)
    {
        var Response = new JsonStructure();

        try
        {
            var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
            var jsonData = JsonDocument.Parse(requestBody);

            if (jsonData.RootElement.TryGetProperty("BranchId", out JsonElement BranchIdElement) &&
                BranchIdElement.TryGetInt32(out int BranchId))
            {
                if (BranchId == 0)
                {
                    Response.Result = true;
                    Response.Message = "Branch data retrieved successfully";
                    Response.Data = new
                    {
                        V_BranchView = (await new CRUD().Read<Branch>(HrmsContext))
                        .OrderByDescending(x => x.Location)
                        .ToList()
                    };
                    httpContext.Response.StatusCode = 200;
                }
                else
                {
                    var branchObj = await HrmsContext.Branches
                        .Include(b => b.Cor)
                        .SingleOrDefaultAsync(b => b.BranchId == BranchId);

                    if (branchObj != null)
                    {
                        Response.Result = true;
                        Response.Message = "Branch record retrieved successfully";
                        Response.Data = new { V_BranchView = branchObj };
                        httpContext.Response.StatusCode = 200;
                    }
                    else
                    {
                        Response.Result = false;
                        Response.Message = "Branch record not found";
                        httpContext.Response.StatusCode = 404;
                    }
                }
            }
            else
            {
                Response.Result = false;
                Response.Message = "Invalid or missing Branch Id";
                httpContext.Response.StatusCode = 400;
            }

            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Branch data retrieval unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // Insert new Branch
    public async Task Insert(HttpContext httpContext, HrmsContext HrmsContext, Branch branch)
    {
        var Response = new JsonStructure();
        try
        {
            var exists = await HrmsContext.Branches
                .AnyAsync(b => b.Location == branch.Location && b.CorId == branch.CorId);

            if (exists)
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Branch data already exists for this Corporate.";
                Response.Data = new { branch };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            await new CRUD().Create<Branch>(HrmsContext, httpContext, branch);
            Response.Result = true;
            Response.Message = "Branch data inserted successfully";
            Response.Data = new { branch };
            httpContext.Response.StatusCode = 201;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Branch data insert unsuccessful";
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
            var branches = JsonSerializer.Deserialize<List<Branch>>(requestBody);

            if (branches == null || branches.Count == 0)
            {
                Response.Result = false;
                Response.Message = "No corporate data provided.";
                httpContext.Response.StatusCode = 400;
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;

            }
            var exists = await HrmsContext.Branches
                .Where(c => branches.Select(x => x.Location).Contains(c.Location))
                .Select(c => c.Location)
                .ToListAsync();

            if (exists.Any())
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Branch data already exists.";
                // Response.Data = new { corporate };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            await new CRUD().CreateMultiple<Branch>(HrmsContext, httpContext, branches);
            Response.Result = true;
            Response.Message = "Branch data inserted successfully";
            // Response.Data = new { corporate };
            httpContext.Response.StatusCode = 201;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Branch data insert unsuccessful";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    // Update existing Branch
    public async Task Update(HttpContext httpContext, HrmsContext HrmsContext, Branch branch)
    {
        var Response = new JsonStructure();
        try
        {
            var exists = await HrmsContext.Branches
                .AnyAsync(b => b.Location == branch.Location && b.CorId == branch.CorId && b.BranchId != branch.BranchId);

            if (exists)
            {
                Response.Result = false;
                Response.ErrorCode = "DuplicateEntry";
                Response.Message = "Branch already exists for this Corporate.";
                Response.Data = new { branch };
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            await new CRUD().Update<Branch>(HrmsContext, httpContext, branch);
            Response.Result = true;
            Response.Message = "Branch data updated successfully";
            Response.Data = new { branch };
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Branch data update unsuccessful";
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

            // 🔹 Step 2: Deserialize JSON into list of Branch objects
            var branches = JsonSerializer.Deserialize<List<Branch>>(requestBody,
                new JsonSerializerOptions { PropertyNameCaseInsensitive = true });

            if (branches == null || !branches.Any())
            {
                Response.Result = false;
                Response.Message = "No branch data provided.";
                httpContext.Response.StatusCode = 400;
                await httpContext.Response.WriteAsJsonAsync(Response);
                return;
            }

            int totalUpdated = 0;
            List<string> skippedBranches = new();

            // 🔹 Step 3: Loop through each branch and update
            foreach (var branch in branches)
            {
                var existingBranch = await HrmsContext.Branches
                    .FirstOrDefaultAsync(b => b.BranchId == branch.BranchId);

                if (existingBranch == null)
                {
                    skippedBranches.Add($"BranchId {branch.BranchId} not found");
                    continue;
                }

                // 🔸 Step 4: Check for duplicate location within same corporate
                bool duplicateExists = await HrmsContext.Branches.AnyAsync(b =>
                    b.CorId == branch.CorId &&
                    b.Location == branch.Location &&
                    b.BranchId != branch.BranchId);

                if (duplicateExists)
                {
                    skippedBranches.Add(branch.Location);
                    continue;
                }

                // 🔸 Step 5: Update fields
                existingBranch.Location = branch.Location;
                existingBranch.Contact = branch.Contact;
                existingBranch.CorId = branch.CorId;

                totalUpdated++;
            }

            // 🔹 Step 6: Save all changes together
            await HrmsContext.SaveChangesAsync();

            Response.Result = true;
            Response.Message = totalUpdated > 0
                ? $"Updated {totalUpdated} branch(es) successfully."
                : "No branches updated.";

            if (skippedBranches.Any())
                Response.Message += $" Skipped: {string.Join(", ", skippedBranches)}.";

            Response.Data = new
            {
                UpdatedCount = totalUpdated,
                Skipped = skippedBranches
            };

            httpContext.Response.StatusCode = 200;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
        catch (Exception ex)
        {
            Response.Result = false;
            Response.Message = "Branch data update unsuccessful.";
            Response.Data = new { Error = ex.Message, Details = ex.InnerException?.Message };
            httpContext.Response.StatusCode = 500;
            await httpContext.Response.WriteAsJsonAsync(Response);
        }
    }

    #region GetAll Entry Sheet Method
    /// <summary>
    /// Retrieves all records or a specific records by ID.
    /// </summary>
    // public async Task GetAll_Entrysheet(HttpContext httpContext, HrmsContext HrmsContext)
    // {
    //     var Response = new JsonStructure();

    //     try
    //     {
    //         // Read the request body as a JSON document
    //         var requestBody = await new StreamReader(httpContext.Request.Body).ReadToEndAsync();
    //         var jsonData = JsonDocument.Parse(requestBody);

    //         // Try to get the "Requestlogid" from the JSON as an integer
    //         if (jsonData.RootElement.TryGetProperty("Cor_Id", out JsonElement CorporateElement) &&
    //             CorporateElement.TryGetInt32(out int Cor_Id))
    //         {
    //             var Corporatelog = (await new CRUD().Read<Corporate>(HrmsContext)).Where(c => c.CorId == Cor_Id).FirstOrDefault();

    //             object _params = new
    //             {
    //                 // FromDate = Requestlog?.Effectivefrom!.Value.AddDays(1 - Requestlog.Effectivefrom!.Value.Day).ToString("yyyy-MM-dd"),
    //                 // ToDate = Requestlog?.Effectiveto!.Value.ToString("yyyy-MM-dd"),
    //                 Cor_ID = Corporatelog?.CorId
    //             };
    //             var Validatelist = await new DataBaseAccess().ExecuteStoredProcedureAsync("sp_Hrms_Get", _params, HrmsContext);

    //             var SpRespnse = Validatelist != null && Validatelist.Any() ? (object)new
    //             {
    //                 V_Validatelist = Validatelist.Count >= 1 ? Validatelist[0] : null,
    //                 V_Corporateview = Validatelist.Count >= 2 ? Validatelist[1] : null

    //             } : "No data found.";
    //             if (Cor_Id != 0)
    //             {
    //                 Response.Result = true;
    //                 Response.ErrorCode = null;
    //                 Response.Message = "Scorecardentry data retrieved successfully";
    //                 Response.Data = new
    //                 {
    //                     V_DateValidation = (await new CRUD().Read<Corporate>(HrmsContext)).Where(c => c.CorId == Cor_Id).FirstOrDefault(),
    //                     V_TabValidation = (await new CRUD().Read<Corporate>(HrmsContext)).Where(c => c.CorId == Cor_Id).FirstOrDefault(),
    //                     SP_Respnse = SpRespnse
    //                 };

    //                 httpContext.Response.StatusCode = 200;
    //                 await httpContext.Response.WriteAsJsonAsync(Response);
    //             }

    //         }
    //     }
    //     catch (Exception ex)// Exception handling
    //     {
    //         Response.Result = false;
    //         Response.ErrorCode = null;
    //         Response.Message = "Scorecardentry data retrieval unsuccessful";
    //         Response.Data = new
    //         {
    //             Data = ex.Message + "For More Details : -------" + ex.InnerException,
    //         };
    //         httpContext.Response.StatusCode = 500;
    //         await httpContext.Response.WriteAsJsonAsync(Response);
    //     }
    // }
    #endregion GetAll Entry Sheet Method this is basic example

}

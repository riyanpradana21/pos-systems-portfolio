<?php

use Illuminate\Support\Facades\Schema;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration {

    public function up()
    {
        Schema::table('stock_opnames', function (Blueprint $table) {

            if (!Schema::hasColumn('stock_opnames', 'notes')) {
                $table->text('notes')->nullable();
            }

        });
    }

    public function down()
    {
        Schema::table('stock_opnames', function (Blueprint $table) {

            if (Schema::hasColumn('stock_opnames', 'notes')) {
                $table->dropColumn('notes');
            }

        });
    }

};